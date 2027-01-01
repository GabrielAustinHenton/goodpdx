import Link from 'next/link'
import { Check } from 'lucide-react'
import { BOOK_HREF, PACKAGES, ADDONS } from '../content'
import { pageMeta } from '../seo'
import { band, wrap, h1, h2, Btn } from '../ui'

export const metadata = pageMeta({
  path: '/claude/packages',
  title: 'AI & Automation Prices for Portland Businesses',
  description: 'What AI and automation setup costs: packages from $750 setup and $150 a month for Portland businesses with 1 to 300 employees. See what each one includes.',
})

export default function Packages() {
  return (
    <>
      <section className={band}>
        <div className={wrap}>
          <h1 className={h1}>Packages and prices</h1>
          <p className="text-lg text-gray-600 max-w-[68ch]">
            Packages for businesses from 1 to 300 employees. Every one starts with a free consultation, online or at your place of business in Oregon. You pay once to build your automations, then a monthly fee so they keep working as your business, Claude and Microsoft 365 change.
          </p>
          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {PACKAGES.map((p) => (
              <article
                key={p.name}
                className={`rounded-2xl p-6 flex flex-col border-2 ${p.featured ? 'border-[#1d4a2f] bg-[#1d4a2f] text-white' : 'border-gray-200 bg-white'}`}
              >
                {p.featured && <span className="self-start text-xs font-bold uppercase tracking-wide bg-[#e8a84a] text-[#0f2a1a] rounded-full px-3 py-1 mb-3">Best for growing teams</span>}
                <h2 className="text-2xl font-bold">{p.name}</h2>
                <p className={`text-sm mb-4 ${p.featured ? 'text-green-100' : 'text-gray-600'}`}>{p.fits}</p>
                <div className="flex flex-wrap gap-x-8 gap-y-3 mb-5">
                  <div>
                    <span className="block text-4xl font-semibold leading-none">{p.setup}</span>
                    <small className="text-sm">one-time setup</small>
                    <small className={`block text-sm font-bold ${p.featured ? 'text-[#e8a84a]' : 'text-[#d47c2f]'}`}>{p.launch} for the first 50</small>
                  </div>
                  <div>
                    <span className="block text-4xl font-semibold leading-none">{p.monthly}</span>
                    <small className="text-sm">per month</small>
                  </div>
                </div>
                <ul className="space-y-2 mb-6">
                  {p.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${p.featured ? 'text-[#e8a84a]' : 'text-[#2d6a4f]'}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Btn href={BOOK_HREF} alt={!p.featured}>Talk about {p.name}</Btn>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-600 max-w-[80ch]">
            Launch offer: the first 50 clients get 50% off setup. Over 300 people, or a bigger project in mind? Ask for a custom quote. Claude and Microsoft 365 subscriptions are paid directly to Anthropic and Microsoft and are separate from these fees. Month to month, cancel with 30 days&apos; notice. <Link href="/claude/questions/claude-setup-cost" className="underline">See first-year cost examples</Link>.
          </p>
        </div>
      </section>

      <section className={`${band} bg-[#f8f7f4]`}>
        <div className={`${wrap} grid md:grid-cols-2 gap-12`}>
          <div>
            <h2 className={h2}>What the monthly fee covers</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Fixing broken app connections and reconnecting after password or plan changes</li>
              <li>Fixing and tuning Power Automate flows when apps or people change</li>
              <li>Turning on new Claude workflows, connectors and Microsoft features as they ship</li>
              <li>Updating your custom skills when prices, services or staff change</li>
              <li>Call or text support with a reply within 1 business day</li>
              <li>A monthly check-in, online, by phone or on site in Oregon</li>
            </ul>
            <p className="mt-5 text-sm text-gray-600 max-w-[60ch]">
              The monthly fee covers automation, not help desk. If you need more than about an hour a month of desktop support (laptops, printers, Wi-Fi), I&apos;ll connect you with a trusted managed IT provider (MSP) and work alongside them.
            </p>
          </div>
          <div>
            <h2 className={h2}>Add-ons</h2>
            <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3">
              {ADDONS.map(([name, price]) => (
                <div key={name} className="contents">
                  <dt className="text-gray-700">{name}</dt>
                  <dd className="font-semibold">{price}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><Btn href={BOOK_HREF}>Schedule a free consultation</Btn></div>
          </div>
        </div>
      </section>
    </>
  )
}
