import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { PHONE, TEL, EMAIL } from './content'
import { SERVICES } from './services'
import NavLinks from './NavLinks'

export const metadata: Metadata = {
  title: {
    default: 'Business automation for Portland · Good PDX',
    template: '%s · Good PDX automation',
  },
  description: `Good PDX automates the busywork for Portland businesses with 1 to 300 employees, using Claude, Microsoft 365, Power Automate and Azure. Free on-site consultation. Call ${PHONE}.`,
}

export default function ClaudeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white text-[#0f2a1a]">
      <nav aria-label="Claude setup" className="border-b border-gray-200 bg-[#e8ede6]">
        <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5 text-sm">
          <Link href="/claude" className="font-bold text-[#1d4a2f]">Automation for local businesses</Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <NavLinks />
            <a href={TEL} className="hidden md:inline-flex py-2 font-bold text-[#1d4a2f] items-center gap-1.5">
              <Phone size={15} aria-hidden="true" /> Call {PHONE}
            </a>
          </div>
        </div>
      </nav>
      {children}
      <div className="border-t border-gray-200 bg-[#f8f7f4]">
        <nav aria-label="Services" className="max-w-6xl mx-auto px-5 pt-8 text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[#1d4a2f]">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/claude/${s.slug}`} className="underline">{s.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col md:flex-row md:justify-between gap-4 text-sm text-gray-600">
          <p>
            <b className="text-[#1d4a2f]">Good PDX</b> · Automation with Claude, Microsoft 365, Power Automate and Azure for Portland businesses<br />
            Call or text <a href={TEL} className="underline">{PHONE}</a> · <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a> · <Link href="/claude/schedule" className="underline">Schedule a time</Link> · <Link href="/privacy" className="underline">Privacy</Link>
          </p>
          <p className="md:text-right">
            Independent consultant. Not affiliated with or endorsed by Anthropic or Microsoft.<br />
            Claude is a product of Anthropic. Microsoft 365, Power Automate and Azure are trademarks of Microsoft.
          </p>
        </div>
      </div>
      {/* Always-visible call button on phones, floating top right under the header */}
      <a
        href={TEL}
        className="md:hidden fixed top-[11.75rem] sm:top-[8.25rem] right-4 z-40 motion-safe:animate-call-pulse inline-flex items-center gap-2 rounded-full border border-black bg-[#d47c2f] text-white text-sm font-semibold px-4 py-2.5 shadow-lg"
      >
        <Phone size={16} aria-hidden="true" /> Call {PHONE}
      </a>
    </div>
  )
}
