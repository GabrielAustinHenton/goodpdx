// Building blocks for the answer pages.
export const link = 'text-[#1d4a2f] font-medium underline underline-offset-2 hover:text-[#2d6a4f]'

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className={link}>{children}</a>
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl md:text-3xl font-bold leading-tight tracking-tight mb-4">{title}</h2>
      <div className="space-y-4 text-lg leading-relaxed text-gray-700">{children}</div>
    </section>
  )
}

// A list of short points, each with a bold lead. Numbered when the order matters.
export function Points({ items, numbered }: { items: [string, React.ReactNode][]; numbered?: boolean }) {
  const List = numbered ? 'ol' : 'ul'
  return (
    <List className="border-b border-gray-300">
      {items.map(([title, text], i) => (
        <li key={title} className="border-t border-gray-300 py-4 flex gap-4">
          {numbered && <span aria-hidden="true" className="w-7 shrink-0 text-2xl font-semibold leading-snug text-[#b9661f]">{i + 1}</span>}
          <div>
            <h3 className="font-bold text-[#0f2a1a]">{title}</h3>
            <div>{text}</div>
          </div>
        </li>
      ))}
    </List>
  )
}

// A normal table on wide screens. On phones each row stacks, with the column name above each value.
export function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <table role="table" className="block md:table w-full text-base text-left border-collapse">
      <caption className="block md:table-caption text-left text-sm text-gray-600 mb-3">{caption}</caption>
      <thead role="rowgroup" className="hidden md:table-header-group">
        <tr role="row">
          {head.map((h) => <th role="columnheader" scope="col" key={h} className="border-b-2 border-[#1d4a2f] py-2 pr-5 align-bottom text-[#0f2a1a]">{h}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block md:table-row-group">
        {rows.map((row, r) => (
          <tr role="row" key={r} className="block md:table-row rounded-xl border border-gray-300 p-4 mb-3 md:border-0">
            {row.map((cell, c) => c === 0
              ? <th role="rowheader" scope="row" key={c} className="block md:table-cell md:border-b border-gray-300 md:py-3 pr-5 align-top font-bold text-[#0f2a1a]">{cell}</th>
              : (
                <td role="cell" key={c} className="block md:table-cell md:border-b border-gray-300 mt-2 md:mt-0 md:py-3 pr-5 align-top">
                  <span className="md:hidden block text-sm text-gray-600">{head[c]}</span>
                  {cell}
                </td>
              ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
