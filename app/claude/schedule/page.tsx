import { PHONE, TEL, EMAIL, BOOKING_URL, BOOKING_HOURS, PACKAGES } from '../content'
import { pageMeta } from '../seo'
import { band, wrap, h1, Btn, Pin } from '../ui'

export const metadata = pageMeta({
  path: '/claude/schedule',
  title: 'Book a Free AI & Automation Consultation in Portland',
  description: `Book a free 30-minute consultation, online or at your business in Oregon, to see what AI and automation can take off your plate. Or call ${PHONE}.`,
})

const BUSINESS_TYPES = ['Plumbing, HVAC or trades', 'Construction or manufacturing', 'Professional services (legal, accounting, insurance)', 'Dental or health office', 'Salon, barber or spa', 'Restaurant or cafe', 'Retail or online shop', 'Real estate', 'Nonprofit', 'Other']
const TEAM_SIZES = ['1 to 10', '11 to 50', '51 to 150', '151 to 300', 'More than 300']
const PACKAGE_OPTIONS = ['Not sure yet', ...PACKAGES.map((p) => p.name)]

const input = 'w-full min-h-12 rounded-xl border-2 border-gray-300 bg-white px-3 py-2.5 text-base focus:border-[#1d4a2f] focus:outline-none'
const label = 'grid gap-1.5 font-medium'

export default async function Schedule({ searchParams }: { searchParams: Promise<{ package?: string; error?: string }> }) {
  const params = await searchParams
  const pkg = PACKAGE_OPTIONS.includes(params.package ?? '') ? params.package : 'Not sure yet'
  const failed = params.error === '1'

  return (
    <section className={band}>
      <div className={`${wrap} grid lg:grid-cols-2 gap-12`}>
        <div>
          <h1 className={h1}>Schedule a time with me</h1>
          <p className="text-lg text-gray-600 mb-6">
            Your first consultation is free and takes 30 minutes. We can meet online, or I can come to your place of business if you&apos;re in Oregon.
          </p>
          <h2 className="font-bold text-lg mb-2">What happens when we meet</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
            <li>We look at how your day runs and where the paperwork piles up</li>
            <li>I show you an automation running on a task like yours</li>
            <li>You get a written recommendation and price within 24 hours</li>
            <li>No pressure and no obligation</li>
          </ul>
        </div>

        <div>
          {BOOKING_URL && (
            <>
              <h2 className="text-2xl font-bold mb-1">Pick a time</h2>
              <p className="text-gray-600 mb-4">Open times are {BOOKING_HOURS}, Pacific Time. When you book, tell me if you&apos;d like to meet online, by phone or in person. In-person meetings are in Oregon only.</p>
              <iframe
                src={`${BOOKING_URL}?hide_gdpr_banner=1&primary_color=1d4a2f`}
                title="Pick a time for your free consultation"
                className="w-full h-[760px] rounded-2xl border border-gray-200 bg-white"
              />
              <p className="text-sm text-gray-600 mt-4 mb-6">
                Can&apos;t find a time that works? <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="underline">Open the calendar in a new tab</a>, send a request below, or call {PHONE}.
              </p>
            </>
          )}
          <div className="flex gap-5 items-start rounded-2xl bg-[#e8ede6] p-6 mb-8">
            <Pin />
            <div>
              <h2 className="font-bold text-lg mb-1">Rather talk now?</h2>
              <p className="text-gray-700 mb-4">
                Call or text <a href={TEL} className="font-bold underline">{PHONE}</a>. If I&apos;m with a client, leave a message and I&apos;ll call back the same day. Or email <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.
              </p>
              <Btn href={TEL} alt>Call {PHONE}</Btn>
            </div>
          </div>
          <form id="request" method="POST" action="/claude/request" className="scroll-mt-40 md:scroll-mt-24 grid gap-4 rounded-2xl border border-gray-200 p-6 bg-[#f8f7f4]">
            <h2 className="text-2xl font-bold">Request a consultation</h2>
            {failed && (
              <p role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-800 p-3">
                Sorry, your request didn&apos;t go through. Please call or text <a href={TEL} className="font-bold underline">{PHONE}</a>, or email <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.
              </p>
            )}
            {/* Spam trap: real people leave this empty */}
            <p className="hidden" aria-hidden="true">
              <label>Leave this empty <input name="company_site" tabIndex={-1} autoComplete="off" /></label>
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={label}>Your name<input name="name" autoComplete="name" required maxLength={200} className={input} /></label>
              <label className={label}>Business name<input name="business" autoComplete="organization" required maxLength={200} className={input} /></label>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={label}>Phone<input name="phone" type="tel" autoComplete="tel" required maxLength={50} className={input} /></label>
              <label className={label}>Email<input name="email" type="email" autoComplete="email" maxLength={200} className={input} /></label>
            </div>
            <label className={label}>Business address or neighborhood, if we&apos;re meeting in person in Oregon<input name="address" autoComplete="street-address" maxLength={300} className={input} /></label>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={label}>Type of business
                <select name="type" className={input}>{BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
              <label className={label}>Number of employees
                <select name="size" className={input}>{TEAM_SIZES.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={label}>Package interest
                <select name="package" defaultValue={pkg} className={input}>{PACKAGE_OPTIONS.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={label}>Microsoft 365 or Google?
                <select name="suite" className={input}>
                  <option>Microsoft 365</option>
                  <option>Google Workspace</option>
                  <option>Both</option>
                  <option>Neither / not sure</option>
                </select>
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={label}>Where should we meet?
                <select name="where" className={input}>
                  <option>Online video call</option>
                  <option>At my business (Oregon only)</option>
                  <option>Phone call</option>
                </select>
              </label>
              <label className={label}>Best days and times<input name="times" placeholder="e.g. weekday mornings" maxLength={200} className={input} /></label>
            </div>
            <label className={label}>What would you automate first?
              <textarea name="message" rows={4} maxLength={4000} placeholder="Invoices, approvals, new hire setup, weekly reports..." className={`${input} min-h-28`} />
            </label>
            <div>
              <button type="submit" className="inline-flex items-center justify-center min-h-12 px-6 rounded-xl font-semibold bg-[#d47c2f] text-white hover:bg-[#b9661f] cursor-pointer">
                Send request
              </button>
            </div>
            <p className="text-sm text-gray-600">I&apos;ll call or text to confirm within 1 business day.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
