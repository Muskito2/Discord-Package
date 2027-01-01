import { useState } from "react";
import type { UnzipFile } from "fflate";

const previewEventLimit = 20;
const previewByteLimit = 512 * 1024;

type ActivityEvent = Record<string, unknown>;

export function readActivityPreview(file: UnzipFile): Promise<ActivityEvent[]> {
  return new Promise((resolve, reject) => {
    const decoder = new TextDecoder();
    const events: ActivityEvent[] = [];
    let pending = "";
    let bytesRead = 0;
    let finished = false;

    file.ondata = (error, chunk, final) => {
      if (finished) return;
      if (error) {
        finished = true;
        reject(error);
        return;
      }

      const bytes = chunk.subarray(0, previewByteLimit - bytesRead);
      bytesRead += bytes.length;
      const complete = final && bytes.length === chunk.length;
      const lines = (pending + decoder.decode(bytes, { stream: !complete })).split("\n");
      pending = complete ? "" : lines.pop() ?? "";

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const event: unknown = JSON.parse(line);
          if (event && typeof event === "object" && !Array.isArray(event)) {
            events.push(event as ActivityEvent);
          }
        } catch {
          // Some exports contain malformed lines between otherwise readable events.
        }
        if (events.length === previewEventLimit) break;
      }

      if (final || bytesRead === previewByteLimit || events.length === previewEventLimit) {
        finished = true;
        if (!final) queueMicrotask(() => file.terminate());
        resolve(events);
      }
    };

    file.start();
  });
}

type Preview =
  | { events: ActivityEvent[] }
  | { error: true };

export default function ActivityPreview({ files }: { files: UnzipFile[] }) {
  const [selected, setSelected] = useState(files[0].name);
  const [previews, setPreviews] = useState<Record<string, Preview>>({});
  const [loading, setLoading] = useState(false);
  const preview = previews[selected];

  async function loadPreview() {
    const file = files.find(({ name }) => name === selected);
    if (!file || preview || loading) return;

    setLoading(true);
    try {
      const events = await readActivityPreview(file);
      setPreviews((previous) => ({ ...previous, [file.name]: { events } }));
    } catch {
      setPreviews((previous) => ({ ...previous, [file.name]: { error: true } }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="dashboard-card dashboard-section" aria-labelledby="activity-preview-title">
      <h2 id="activity-preview-title" className="dashboard-heading">Activity logs</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Preview up to {previewEventLimit} events from the beginning of a log. Event details stay in this session.
      </p>
      <div className="mt-4 flex flex-wrap items-end gap-2">
        <label className="grid min-w-0 gap-1 text-sm font-medium">
          Activity file
          <select
            className="dashboard-field w-full max-w-md"
            value={selected}
            onChange={(event) => setSelected(event.currentTarget.value)}
            disabled={loading}
          >
            {files.map(({ name }) => <option key={name} value={name}>{name.slice("Activity/".length)}</option>)}
          </select>
        </label>
        <button type="button" className="dashboard-action" onClick={loadPreview} disabled={loading || !!preview}>
          {loading ? "Reading…" : "Read preview"}
        </button>
      </div>
      {preview && ("error" in preview ? (
        <p className="mt-3 text-sm text-rose-700 dark:text-rose-300" role="status">
          This log could not be read.
        </p>
      ) : preview.events.length ? (
        <ul className="mt-4 max-h-96 overflow-auto">
          {preview.events.map((event, index) => (
            <li key={index} className="border-b border-gray-200 dark:border-gray-700">
              <details className="py-2">
                <summary className="cursor-pointer break-words text-sm font-medium">
                  {typeof event.event_type === "string" ? event.event_type : `Event ${index + 1}`}
                  {typeof event.timestamp === "string" && (
                    <span className="ml-2 font-normal text-gray-600 dark:text-gray-300">{event.timestamp}</span>
                  )}
                </summary>
                <pre className="mt-2 max-h-60 overflow-auto rounded-lg bg-gray-100 p-3 text-xs dark:bg-[#181a25]">
                  {JSON.stringify(event, null, 2)}
                </pre>
              </details>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300" role="status">
          No readable events were found in the preview.
        </p>
      ))}
    </section>
  );
}
