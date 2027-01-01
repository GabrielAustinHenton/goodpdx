'use client'

import { usePathname } from 'next/navigation'
import { Phone } from 'lucide-react'
import { PHONE, TEL } from './content'

// Always-visible call button on phones, floating top right under the header.
// Left off the quiz, where it would cover the answers. On the question pages it sits at the
// bottom corner, so it doesn't cover the text people are reading.
export default function CallButton() {
  const pathname = usePathname()
  if (pathname.startsWith('/claude/quiz')) return null
  const place = pathname.startsWith('/claude/questions') ? 'bottom-4' : 'top-[11.75rem] sm:top-[8.25rem]'
  return (
    <a
      href={TEL}
      className={`md:hidden fixed ${place} right-4 z-40 motion-safe:animate-call-pulse inline-flex items-center gap-2 rounded-full border border-black bg-[#d47c2f] text-white text-sm font-semibold px-4 py-2.5 shadow-lg`}
    >
      <Phone size={16} aria-hidden="true" /> Call {PHONE}
    </a>
  )
}
