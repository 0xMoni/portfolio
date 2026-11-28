type Row = { label: string; value: number; note?: string };

type Props = {
  title: string;
  unit: string;
  rows: Row[];
  caption?: string;
};

/**
 * Horizontal bar chart in plain HTML. The visual bars are hidden from assistive
 * tech; the same numbers are exposed as a table so the chart is never the only
 * way to read the data.
 */
export function Bars({ title, unit, rows, caption }: Props) {
  const max = Math.max(...rows.map((r) => r.value));
  const fmt = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return (
    <figure className="my-8 rounded-lg border border-line p-5">
      <p className="mb-5 text-sm font-medium text-fg">{title}</p>
      <div aria-hidden className="space-y-3">
        {rows.map((r, i) => {
          const isAfter = /after/i.test(r.label);
          return (
            <div key={r.label} className="grid grid-cols-[6.5rem_1fr_5.5rem] items-center gap-3 sm:grid-cols-[8rem_1fr_7rem]">
              <span className="font-mono text-xs text-fg-2">{r.label}</span>
              <div className="h-5">
                <div
                  className={`bar-grow h-full rounded-sm ${isAfter ? "bg-accent" : "bg-fg-3/40"}`}
                  style={{ width: `${Math.max(1.5, (r.value / max) * 100)}%`, animationDelay: `${i * 80}ms` }}
                />
              </div>
              <span className="text-right font-mono text-xs leading-tight text-fg">
                {fmt(r.value)} {unit}
                {r.note && <span className="block text-accent">{r.note}</span>}
              </span>
            </div>
          );
        })}
      </div>
      <div className="sr-only">
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">Time ({unit})</th>
            <th scope="col">Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{fmt(r.value)}</td>
              <td>{r.note ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {caption && <figcaption className="mt-5 border-t border-line pt-3 text-xs leading-relaxed text-fg-3">{caption}</figcaption>}
    </figure>
  );
}
