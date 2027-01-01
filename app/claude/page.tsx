import Image from 'next/image'
import Link from 'next/link'
import { Bot, Workflow, Mail, Cloud, MapPin, ShieldCheck, FileCheck2, CalendarCheck, Handshake } from 'lucide-react'
import { BOOK_HREF, PHONE, TEL, INDUSTRIES } from './content'
import { SERVICES } from './services'
import { QUESTIONS } from './questions/questions'
import { IN_PERSON_TEXT, JsonLd, businessData, pageMeta } from './seo'
import { band, wrap, h1, h2, Btn, Pin } from './ui'

export const metadata = pageMeta({
  path: '/claude',
  title: 'AI Help & Business Automation in Portland, OR',
  description: `Local AI help and business automation for Portland companies with 1 to 300 employees, using Claude and Microsoft 365. Free consultation, online or in person in Oregon. Call ${PHONE}.`,
})

const tools = [
  {
    icon: Bot,
    name: 'Claude for Small Business',
    pitch: 'An AI assistant wired into QuickBooks, Square, Stripe, Shopify, HubSpot and your inbox. It drafts invoices, follow-ups, reports and posts, and waits for your OK before anything goes out.',
  },
  {
    icon: Workflow,
    name: 'Power Automate',
    pitch: 'The flows that move work between people and apps on their own: approvals in Teams, form submissions into SharePoint, invoices routed to the right person, alerts when something is late.',
  },
  {
    icon: Mail,
    name: 'Microsoft 365',
    pitch: 'Outlook, Teams, SharePoint and OneDrive set up the way your business actually works: shared mailboxes, clean folder permissions, licenses that match your staff, and security turned on.',
  },
  {
    icon: Cloud,
    name: 'Azure',
    pitch: 'When a flow needs more muscle: Entra ID sign-in and user management, Logic Apps and Functions for heavier integrations, and connections to the line-of-business software you already run.',
  },
]

const examples = [
  ['New customer intake', 'A web form lands in your CRM or a SharePoint list, the customer gets a welcome email, and the right person is pinged in Teams.'],
  ['Invoice chasing', 'Overdue invoices in QuickBooks get a polite reminder drafted by Claude. You approve it with one click.'],
  ['Approvals', 'Purchase requests, time off and quotes go to the right manager in Teams or Outlook, with a record of who approved what.'],
  ['New hire setup', 'One form creates the account, assigns the Microsoft 365 license, adds them to Teams and shares the right folders.'],
  ['Monday reports', 'Sales, cash and job status summarized and in your inbox before you open the shop.'],
  ['Quotes and documents', 'Contracts, quotes and proposals drafted from your templates and prices, ready to review and send.'],
]

const sizes = [
  ['1 to 10 people', 'The owner does the books at night. I take the repeat work off your plate so evenings are yours again.'],
  ['10 to 50 people', 'Handoffs start slipping. I connect your apps and build approvals so nothing waits in someone’s inbox.'],
  ['50 to 300 people', 'Departments run on spreadsheets and email chains. I standardize Microsoft 365 and automate across teams, with Azure where it’s needed.'],
]

const why = [
  { icon: MapPin, title: 'Local, online or in person', text: 'We can meet online, or I can come to your business if you’re in Oregon. Either way, I see how the work really gets done before I build anything.' },
  { icon: FileCheck2, title: 'You own everything', text: 'Flows, skills and settings live in your own Microsoft 365 and Claude accounts, documented in plain English.' },
  { icon: ShieldCheck, title: 'You stay in control', text: 'Anything that sends, posts or pays waits for a person to approve it. Access matches what each person already has.' },
  { icon: CalendarCheck, title: 'Month to month', text: 'No long contract. Cancel with 30 days’ notice and keep everything that was built.' },
]

const steps = [
  ['Free consultation', 'We meet online, or at your business if you’re in Oregon, and find the tasks that eat your team’s hours.'],
  ['Automation plan', 'Within 24 hours you get a written plan: what to automate first, what it costs, and what it saves.'],
  ['Build and connect', 'I set up Claude, Microsoft 365, Power Automate and Azure pieces, and link the apps you already pay for.'],
  ['Train your team', 'Hands-on training online, or on site in Oregon, plus a one-page cheat sheet for every automation.'],
  ['Keep it running', 'Every month I fix what breaks, tune what’s slow and add the next automation.'],
]

const faqs: [string, React.ReactNode][] = [
  ['Do you work with businesses my size?', 'Yes. I work with businesses from 1 to 300 employees, from a solo contractor to a multi-location company. The packages scale with your headcount.'],
  ['We already use Microsoft 365. Do we need Claude too?', 'Not always. Many of the biggest wins are Power Automate flows inside the Microsoft 365 you already pay for. I’ll recommend Claude only where it does something your current tools can’t.'],
  ['Do you do IT support, like fixing laptops and printers?', 'My focus is automation. If you need more than about an hour a month of desktop support, I’ll connect you with a trusted managed IT provider (MSP) and work alongside them, so you get the right help at the right price.'],
  ['Will the AI send emails or pay bills without me?', 'No. Claude drafts the work and you approve before anything sends, posts or pays. It can only see what your own accounts can already see.'],
  ['Do I need to be good with computers?', 'No. I do the setup and train you and your staff in plain language. If something breaks, you call me.'],
  ['What does the software itself cost?', <>You pay Anthropic and Microsoft directly for your Claude and Microsoft 365 plans, and I&apos;ll recommend the right ones. Many Power Automate flows are included with Microsoft 365 business plans. <a href="https://claude.com/pricing" className="underline">See Claude prices</a>.</>],
  ['Is my business data used to train the AI?', 'On Claude’s Team and Enterprise plans, Anthropic doesn’t use your data for training by default.'],
  ['Where do you work?', `If you’re in Oregon, I can come to you, including in Portland, ${IN_PERSON_TEXT}. In Vancouver, WA, we meet online. Online works for Oregon businesses too, for the first consultation and for training.`],
]

export default function ClaudeHome() {
  return (
    <>
      <JsonLd data={businessData} />
      <section className={band}>
        <div className={`${wrap} grid md:grid-cols-[1fr_1.15fr] gap-10 items-center`}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#2d6a4f] mb-3">AI help and business automation in Portland, Oregon</p>
            <h1 className={h1}>Stop paying people to do work a computer should do.</h1>
            <p className="text-lg text-gray-600 mb-7 max-w-[60ch]">
              I automate the repetitive work in Portland businesses with Claude, Microsoft 365, Power Automate and Azure. Invoices, approvals, intake, reports and handoffs run on their own, and your team gets its hours back.
            </p>
            <div className="flex flex-wrap gap-3">
              <Btn href={BOOK_HREF}>Get a free consultation</Btn>
              <Btn href={TEL} alt>Call {PHONE}</Btn>
            </div>
            <p className="mt-5 text-sm text-gray-600">We can meet online, or I can come to your place of business if you&apos;re in Oregon.</p>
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

      <section className="border-y border-gray-200 bg-[#f8f7f4] px-5 py-6">
        <dl className={`${wrap} grid grid-cols-2 md:grid-cols-4 gap-6 text-center`}>
          {[
            ['1 to 300', 'employees'],
            ['4 platforms', 'Claude · M365 · Power Automate · Azure'],
            ['Free', 'consultation, online or in person in Oregon'],
            ['50% off', 'setup for the first 50 clients'],
          ].map(([big, small]) => (
            <div key={big}>
              <dt className="text-2xl md:text-3xl font-bold text-[#1d4a2f]">{big}</dt>
              <dd className="text-sm text-gray-600">{small}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={band} id="what">
        <div className={wrap}>
          <h2 className={h2}>One person who knows all the pieces.</h2>
          <p className="text-lg text-gray-600 max-w-[68ch] mb-8">
            Most businesses already pay for tools that could do more. I connect them and make them work together, so your team stops copying, pasting and chasing.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {tools.map(({ icon: Icon, name, pitch }) => (
              <div key={name} className="rounded-2xl border border-gray-200 p-6 flex gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#e8ede6] text-[#1d4a2f] flex items-center justify-center"><Icon size={22} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-bold text-lg mb-1">{name}</h3>
                  <p className="text-gray-600">{pitch}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${band} bg-[#e8ede6]`} id="services">
        <div className={wrap}>
          <h2 className={h2}>What do you need help with?</h2>
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-6 mt-8">
            {SERVICES.map((s) => (
              <li key={s.slug} className="border-t-2 border-[#1d4a2f] pt-4">
                <h3 className="font-bold text-lg mb-1">
                  <Link href={`/claude/${s.slug}`} className="text-[#1d4a2f] underline">{s.name}</Link>
                </h3>
                <p className="text-gray-700">{s.card}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${band} bg-[#f8f7f4]`} id="examples">
        <div className={wrap}>
          <h2 className={h2}>What gets automated</h2>
          <p className="text-gray-700 max-w-[68ch] mb-8">A few of the jobs I take off people&apos;s desks. Your consultation turns up the ones that matter most for you.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {examples.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white border border-gray-200 p-6">
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${band} bg-[#1d4a2f] text-white`}>
        <div className={`${wrap} flex flex-col sm:flex-row gap-6 items-start`}>
          <Pin />
          <div>
            <h2 className={h2}>Meet online, or I&apos;ll come to you in Oregon.</h2>
            <p className="text-lg text-green-50/90 mb-6 max-w-[68ch]">
              Your first consultation is free. We can meet online, or at your shop, office or job site if you&apos;re in Oregon. I&apos;ll look at how work moves through your business, show you an automation running on a task like yours, and tell you honestly what&apos;s worth automating and what isn&apos;t. Prefer a phone call? That works too.
            </p>
            <div className="flex flex-wrap gap-3">
              <Btn href={BOOK_HREF}>Pick a time</Btn>
              <Btn href={TEL} alt dark>Call or text {PHONE}</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className={band} id="size">
        <div className={wrap}>
          <h2 className={h2}>Built for businesses from 1 to 300 people.</h2>
          <div className="grid md:grid-cols-3 gap-7 mt-8">
            {sizes.map(([title, text]) => (
              <div key={title} className="border-t-2 border-[#1d4a2f] pt-4">
                <h3 className="font-bold text-xl text-[#d47c2f] mb-2">{title}</h3>
                <p className="text-gray-700">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8"><Btn href="/claude/packages">See packages and prices</Btn></div>
        </div>
      </section>

      <section className={`${band} bg-[#f8f7f4]`} id="how">
        <div className={wrap}>
          <h2 className={h2}>How it works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-7 mt-8">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-[#1d4a2f] pt-4">
                <span className="block text-4xl font-semibold text-[#d47c2f] leading-none mb-2">{i + 1}</span>
                <h3 className="font-bold text-lg mb-1">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={band} id="why">
        <div className={wrap}>
          <h2 className={h2}>Why businesses work with me</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {why.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon size={26} aria-hidden="true" className="text-[#d47c2f] mb-3" />
                <h3 className="font-bold text-lg mb-1">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${band} bg-[#e8ede6]`} id="msp">
        <div className={`${wrap} flex flex-col sm:flex-row gap-6 items-start`}>
          <span className="w-14 h-14 shrink-0 rounded-2xl bg-white text-[#1d4a2f] flex items-center justify-center"><Handshake size={28} aria-hidden="true" /></span>
          <div>
            <h2 className={h2}>Automation first. Desktop support goes to a pro.</h2>
            <p className="text-lg text-gray-700 max-w-[72ch]">
              I build automations; I don&apos;t fix printers. If your business needs more than about an hour a month of hands-on desktop support, like laptops, Wi-Fi or help desk tickets, I&apos;ll connect you with a trusted managed IT provider (MSP) and work alongside them. You get the right help at the right price, and your automations keep running.
            </p>
          </div>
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
            <details key={q} className="border-t border-gray-300 py-4">
              <summary className="font-semibold cursor-pointer">{q}</summary>
              <p className="mt-2 text-gray-700">{a}</p>
            </details>
          ))}
          <h3 className="text-xl font-bold mt-10 mb-3">Longer answers</h3>
          <ul className="space-y-3">
            {QUESTIONS.map((q) => (
              <li key={q.slug}><Link href={`/claude/questions/${q.slug}`} className="text-[#1d4a2f] font-medium underline underline-offset-2">{q.question}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${band} bg-[#0f2a1a] text-white`}>
        <div className={`${wrap} flex flex-col md:flex-row md:items-center md:justify-between gap-6`}>
          <div>
            <h2 className={h2}>Launch offer: half off setup for the first 50 businesses.</h2>
            <p className="text-green-100/90">My first 50 clients pay half the setup fee: Starter setup is $375 instead of $750.</p>
          </div>
          <div className="shrink-0"><Btn href={BOOK_HREF}>Claim a launch spot</Btn></div>
        </div>
      </section>
    </>
  )
}
