'use client'

import { usePathname } from 'next/navigation'
import { Phone } from 'lucide-react'
import { PHONE, TEL } from './content'

// Always-visible call button on phones, floating top right under the header.
// Left off the quiz, where it would cover the answers.
export default function CallButton() {
  if (usePathname().startsWith('/claude/quiz')) return null
  return (
    <a
      href={TEL}
      className="md:hidden fixed top-[11.75rem] sm:top-[8.25rem] right-4 z-40 motion-safe:animate-call-pulse inline-flex items-center gap-2 rounded-full border border-black bg-[#d47c2f] text-white text-sm font-semibold px-4 py-2.5 shadow-lg"
    >
      <Phone size={16} aria-hidden="true" /> Call {PHONE}
    </a>
  )
}
