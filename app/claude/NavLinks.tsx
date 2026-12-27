'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BOOK_HREF } from './content'

const links = [
  { href: '/claude', label: 'Overview' },
  { href: '/claude/packages', label: 'Packages' },
  { href: BOOK_HREF, label: 'Schedule a time' },
]

export default function NavLinks() {
  const pathname = usePathname()
  return (
    <>
      {links.map((l) => {
        const current = pathname === l.href || pathname === `${l.href}/`
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={current ? 'page' : undefined}
            className={`py-2 hover:text-[#1d4a2f] ${current ? 'text-[#1d4a2f] font-semibold' : 'text-gray-700'}`}
          >
            {l.label}
          </Link>
        )
      })}
    </>
  )
}
