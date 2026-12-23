import Link from 'next/link'

export const metadata = {
  title: 'Page not found — Good PDX',
}

const links = [
  { href: '/', label: 'Home' },
  { href: '/goodfood', label: 'Food & Drink' },
  { href: '/neighborhoods', label: 'Neighborhoods' },
  { href: '/directory', label: 'Business Directory' },
  { href: '/claude', label: 'Business Automation' },
]

export default function NotFound() {
  return (
    <section className="px-5 py-20 md:py-28">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#2d6a4f] mb-3">404</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0f2a1a] mb-4">This page took a wrong turn.</h1>
        <p className="text-lg text-gray-600 mb-8">
          We couldn&apos;t find what you were looking for. It may have moved, or the link may be mistyped. Try one of these instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                i === 0
                  ? 'inline-flex items-center min-h-12 px-6 rounded-xl font-semibold bg-[#1d4a2f] text-white hover:bg-[#2d6a4f]'
                  : 'inline-flex items-center min-h-12 px-5 rounded-xl font-semibold border-2 border-[#1d4a2f] text-[#1d4a2f] hover:bg-[#e8ede6]'
              }
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
