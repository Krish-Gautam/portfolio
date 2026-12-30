export type Searchable = { title: string; text?: string };

const filler = new Set(
  "a an and are at can could did do does for have how i in is it me my of on or should tell the to was what where which who with you your about".split(" "),
);

const words = (s: string) =>
  s
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .map((w) => w.replace(/\.+$/, ""))
    .filter(Boolean);

/** Best matches first. Every word must match in a short query, half of them in a longer question. */
export function search<T extends Searchable>(items: T[], query: string): T[] {
  const all = words(query);
  const useful = all.filter((w) => !filler.has(w));
  const terms = useful.length ? useful : all;
  if (!terms.length) return items;

  return items
    .map((item) => {
      const title = words(item.title);
      const text = words(item.text ?? "");
      const points = terms.map((term) => {
        if (title.includes(term)) return 4;
        if (title.some((w) => w.startsWith(term))) return 3;
        return text.some((w) => w.startsWith(term)) ? 1 : 0;
      });
      const hits = points.filter(Boolean).length;
      const enough = hits >= (terms.length < 3 ? terms.length : terms.length / 2);
      const exact = title.join(" ") === all.join(" ") ? 100 : 0;
      return { item, score: enough ? points.reduce<number>((a, b) => a + b, exact) : 0 };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
