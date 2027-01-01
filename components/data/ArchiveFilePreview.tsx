import { useState } from "react";
import type { UnzipFile } from "fflate";
import Utils from "../utils";

const maxPreviewBytes = 512 * 1024;
const previewGroups = [
  ["activities", "Discord activities"],
  ["ads", "Ads"],
  ["support_tickets", "Support tickets"],
] as const;

function categoryName(path: string) {
  return path.split("/", 1)[0].toLowerCase().replaceAll(" ", "_");
}

export function isPreviewableArchiveFile(path: string) {
  const name = path.slice(path.lastIndexOf("/") + 1);

  return previewGroups.some(([key]) => key === categoryName(path))
    && !name.startsWith(".")
    && /\.(json|txt)$/i.test(name);
}

type FilePreview =
  | { text: string }
  | { error: string };

export default function ArchiveFilePreview({ files }: { files: UnzipFile[] }) {
  const [selected, setSelected] = useState(files[0].name);
  const [previews, setPreviews] = useState<Record<string, FilePreview>>({});
  const [loading, setLoading] = useState(false);
  const preview = previews[selected];

  async function readFile() {
    if (loading || preview) return;

    const file = files.find(({ name }) => name === selected);
    if (!file) return;

    if (file.originalSize !== undefined && file.originalSize > maxPreviewBytes) {
      setPreviews((previous) => ({ ...previous, [selected]: { error: "This file is larger than the 512 KB preview limit." } }));
      return;
    }

    setLoading(true);
    try {
      const contents = await Utils.readFile(selected, files, { maxSizeBytes: maxPreviewBytes });
      if (contents === null) throw new Error("File unavailable");

      const text = /\.json$/i.test(selected)
        ? JSON.stringify(JSON.parse(contents.replace(/^\uFEFF/, "")), null, 2)
        : contents;
      setPreviews((previous) => ({ ...previous, [selected]: { text } }));
    } catch {
      setPreviews((previous) => ({
        ...previous,
        [selected]: { error: "This file could not be previewed. It may be malformed or too large." },
      }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="dashboard-card dashboard-section" aria-labelledby="archive-file-preview-title">
      <h2 id="archive-file-preview-title" className="dashboard-heading">More archive files</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Open a JSON or text file from your ZIP. Its contents stay in this session.
      </p>
      <div className="mt-4 flex flex-wrap items-end gap-2">
        <label className="grid min-w-0 gap-1 text-sm font-medium">
          Archive file
          <select
            className="dashboard-field w-full max-w-md truncate"
            value={selected}
            onChange={(event) => setSelected(event.currentTarget.value)}
            disabled={loading}
          >
            {previewGroups.map(([key, label]) => {
              const group = files.filter(({ name }) => categoryName(name) === key);
              if (!group.length) return null;

              return (
                <optgroup key={key} label={label}>
                  {group.map(({ name }) => (
                    <option key={name} value={name}>{name.slice(name.indexOf("/") + 1)}</option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </label>
        <button type="button" className="dashboard-action" onClick={readFile} disabled={loading || !!preview}>
          {loading ? "Reading…" : "Read file"}
        </button>
      </div>
      {preview && ("error" in preview ? (
        <p className="mt-3 text-sm text-rose-700 dark:text-rose-300" role="status">{preview.error}</p>
      ) : preview.text ? (
        <pre className="mt-4 max-h-96 overflow-auto rounded-lg bg-gray-100 p-3 text-xs dark:bg-[#111318]" tabIndex={0}>
          {preview.text}
        </pre>
      ) : (
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300" role="status">This file is empty.</p>
      ))}
    </section>
  );
}
