import Link from 'next/link'

export const band = 'px-5 py-14 md:py-20'
export const wrap = 'max-w-6xl mx-auto'
export const h1 = 'text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight mb-5'
export const h2 = 'text-3xl md:text-4xl font-bold leading-[1.08] tracking-tight mb-4'

export function Btn({ href, children, alt, dark }: { href: string; children: React.ReactNode; alt?: boolean; dark?: boolean }) {
  const base = 'inline-flex items-center justify-center min-h-12 px-6 rounded-xl font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2'
  const look = alt
    ? dark ? 'border-2 border-white/80 text-white hover:bg-white/10' : 'border-2 border-[#1d4a2f] text-[#1d4a2f] hover:bg-[#e8ede6]'
    : 'bg-[#d47c2f] text-white hover:bg-[#b9661f]'
  const cls = `${base} ${look}`
  return href.startsWith('/') ? <Link href={href} className={cls}>{children}</Link> : <a href={href} className={cls}>{children}</a>
}

export function Pin() {
  return (
    <svg viewBox="0 0 72 72" aria-hidden="true" className="w-16 h-16 shrink-0">
      <circle cx="36" cy="36" r="34" fill="#e8a84a" />
      <path d="M36 16c-9 0-15 6.5-15 15 0 11 15 25 15 25s15-14 15-25c0-8.5-6-15-15-15z" fill="#fff" stroke="#0f2a1a" strokeWidth="3" />
      <circle cx="36" cy="31" r="5" fill="#0f2a1a" />
    </svg>
  )
}
