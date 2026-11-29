// The frame every case-study chart shares: a title, the plot, a legend, the numbers as a table for
// anyone who can't or won't read the plot, and a caption that ends in its source sword.
export function ChartFigure({
  id,
  title,
  legend,
  table,
  caption,
  children,
}: {
  id: string;
  title: string;
  legend: { label: string; chosen: boolean }[];
  table: { head: string[]; rows: string[][] };
  caption: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure data-chart={id} className="card reveal mt-10 mb-2 p-5 min-[600px]:p-8">
      <h3 className="font-serif text-[22px] leading-[1.25] text-ivory">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-parchment">
        {legend.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`block size-2.5 rounded-full ${item.chosen ? 'bg-crimson-bright' : 'chart-muted-bg'}`}
            />
            {item.label}
          </li>
        ))}
      </ul>
      {children}
      <details className="mt-6 text-[14px] text-parchment">
        <summary className="cursor-pointer text-ivory">Show the numbers</summary>
        <div className="mt-3">
          <table className="w-full border-collapse text-left text-[13px] tabular-nums min-[600px]:text-[14px]">
            <thead>
              <tr>
                {table.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-border py-2 pr-4 font-normal text-ivory">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="border-b border-border py-2 pr-4 font-normal">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="border-b border-border py-2 pr-4">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <figcaption className="mt-5 text-[14px] leading-[1.6] text-parchment [&_p]:mt-0 [&_p]:text-[14px] [&_p]:leading-[1.6]">
        {caption}
      </figcaption>
    </figure>
  );
}
