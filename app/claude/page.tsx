import Image from 'next/image'
import { PHONE, TEL, INDUSTRIES } from './content'
import { band, wrap, h1, h2, Btn, Pin } from './ui'

export const metadata = {
  title: { absolute: 'Claude setup for Portland small businesses · Good PDX' },
}

const steps = [
  ['Free visit', 'I come to your business and learn which tasks eat your evenings.'],
  ['Connect your apps', 'I set up the right Claude plan and link the tools you already pay for.'],
  ['Turn on workflows', 'Invoice chasing, cash forecasts, weekly posts: only what fits you.'],
  ['Train your team', 'Hands-on training on site, plus a one-page cheat sheet.'],
  ['Keep it running', 'Every month I fix connections, add new features and adjust as you grow.'],
]

const faqs: [string, React.ReactNode][] = [
  ['Will the AI send emails or pay bills without me?', 'No. Claude drafts the work and you approve before anything sends, posts or pays. It can only see what your own accounts can already see.'],
  ['Do I need to be good with computers?', 'No. I do the setup and train you and your staff in plain language. If something breaks, you call me.'],
  ['What does Claude itself cost?', <>You pay Anthropic directly for your Claude plan. For one person that&apos;s usually Pro at $20 a month; for a team, the Team plan is priced per person per month. I&apos;ll recommend the right one. <a href="https://claude.com/pricing" className="underline">See current prices</a>.</>],
  ['Is my business data used to train the AI?', 'On the Team and Enterprise plans, Anthropic doesn’t use your data for training by default.'],
  ['Can I cancel the monthly plan?', 'Yes, month to month with 30 days’ notice. Your Claude account and data stay yours.'],
  ['Where do you work?', 'Portland and the surrounding area. I come to you for the first consultation and for on-site training.'],
]

export default function ClaudeHome() {
  return (
    <>
      <section className={band}>
        <div className={`${wrap} grid md:grid-cols-[1fr_1.15fr] gap-10 items-center`}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#2d6a4f] mb-3">Claude for Small Business setup · Portland</p>
            <h1 className={h1}>Portland small businesses: let Claude handle the paperwork.</h1>
            <p className="text-lg text-gray-600 mb-7 max-w-[60ch]">
              I set up Claude for Small Business for local shops, offices and trades. I connect it to the apps you already use, turn on the workflows you need, train your team, and keep it running every month.
            </p>
            <div className="flex flex-wrap gap-3">
              <Btn href="/claude/schedule">Schedule a free consultation</Btn>
              <Btn href={TEL} alt>Call {PHONE}</Btn>
            </div>
            <p className="mt-5 text-sm text-gray-600">I&apos;ll come to your place of business for the first consultation, anywhere in the Portland area.</p>
          </div>
          <Image
            src="/claude/street.svg"
            alt="A main street of a plumbing shop, a dental office and a salon, each linked to one assistant hub"
            width={640}
            height={440}
            priority
            className="w-full h-auto rounded-xl"
          />
        </div>
      </section>

      <section className={`${band} bg-[#1d4a2f] text-white`}>
        <div className={`${wrap} flex flex-col sm:flex-row gap-6 items-start`}>
          <Pin />
          <div>
            <h2 className={h2}>I come to you.</h2>
            <p className="text-lg text-green-50/90 mb-6 max-w-[68ch]">
              Your first consultation happens at your shop, office or job site, at no cost. I&apos;ll see how your day actually runs, show you Claude working on a task like yours, and tell you honestly what it can and can&apos;t take off your plate. Prefer a call or video? That works too.
            </p>
            <div className="flex flex-wrap gap-3">
              <Btn href="/claude/schedule">Pick a time</Btn>
              <Btn href={TEL} alt dark>Call or text {PHONE}</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className={`${band} bg-[#f8f7f4]`} id="how">
        <div className={wrap}>
          <h2 className={h2}>One setup fee, then a monthly fee to keep it running.</h2>
          <p className="text-gray-700 max-w-[68ch]">
            Claude for Small Business is Anthropic&apos;s add-on that connects Claude to tools like QuickBooks, Square, Stripe, Shopify, Google Workspace, Microsoft 365, HubSpot and Canva. It comes with ready-made workflows for invoices, payroll planning, month-end close, marketing and more. Nothing sends, posts or pays until you approve it.
          </p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-7 mt-8">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-[#1d4a2f] pt-4">
                <span className="block text-4xl font-semibold text-[#d47c2f] leading-none mb-2">{i + 1}</span>
                <h3 className="font-bold text-lg mb-1">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8"><Btn href="/claude/packages">See packages and prices</Btn></div>
        </div>
      </section>

      <section className={band} id="who">
        <div className={wrap}>
          <h2 className={h2}>Built for the businesses on your street.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className="rounded-2xl border border-gray-200 p-6">
                <h3 className="font-bold text-lg mb-2">{ind.name}</h3>
                <p className="text-gray-600 mb-3">{ind.does}</p>
                <p className="text-sm text-[#2d6a4f]"><b>Connects:</b> {ind.apps}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${band} bg-[#f8f7f4]`}>
        <div className={`${wrap} max-w-3xl`}>
          <h2 className={h2}>Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="border-t border-gray-300 py-4 group">
              <summary className="font-semibold cursor-pointer">{q}</summary>
              <p className="mt-2 text-gray-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${band} bg-[#0f2a1a] text-white`}>
        <div className={`${wrap} flex flex-col md:flex-row md:items-center md:justify-between gap-6`}>
          <div>
            <h2 className={h2}>Launch offer: half off setup for the first 50 businesses.</h2>
            <p className="text-green-100/90">My first 50 clients pay half the setup fee: Starter setup is $375 instead of $750.</p>
          </div>
          <div className="shrink-0"><Btn href="/claude/schedule">Claim a launch spot</Btn></div>
        </div>
      </section>
    </>
  )
}
