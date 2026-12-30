const categories = [
  { key: "account", label: "Account" },
  { key: "messages", label: "Messages" },
  { key: "servers", label: "Servers" },
  { key: "activity", label: "Activity logs" },
  { key: "activities", label: "Discord activities" },
  { key: "ads", label: "Ads" },
  { key: "support_tickets", label: "Support tickets" },
] as const;

type Category = (typeof categories)[number]["key"];
type CategoryCounts = Partial<Record<Category, number>>;

export function countArchiveFiles(paths: Iterable<string>): CategoryCounts {
  const counts: CategoryCounts = {};

  for (const path of paths) {
    const separator = path.indexOf("/");
    if (separator === -1) continue;

    const key = path.slice(0, separator).toLowerCase().replaceAll(" ", "_");
    const category = categories.find((entry) => entry.key === key);
    if (!category) continue;

    const filename = path.slice(path.lastIndexOf("/") + 1);
    if (filename === ".DS_Store" || filename.startsWith("._")) continue;

    counts[category.key] = (counts[category.key] ?? 0) + (filename ? 1 : 0);
  }

  return counts;
}

export default function ArchiveContents({ counts }: { counts: CategoryCounts }) {
  return (
    <section className="dashboard-card dashboard-section" aria-labelledby="archive-contents-title">
      <h2 id="archive-contents-title" className="dashboard-heading">Archive contents</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Files found in your ZIP. The dashboard shows the data it can currently read.
      </p>
      <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map(({ key, label }) => {
          const count = counts[key];
          const present = typeof count === "number";

          return (
            <div key={key} className="flex min-w-0 items-baseline justify-between gap-3 border-b border-gray-200 py-2 dark:border-gray-700">
              <dt className="text-sm font-medium">{label}</dt>
              <dd className={present ? "shrink-0 text-sm text-indigo-700 dark:text-indigo-300" : "shrink-0 text-sm text-gray-600 dark:text-gray-400"}>
                {present ? (count === 0 ? "Empty folder" : `${count} ${count === 1 ? "file" : "files"}`) : "Not included"}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
