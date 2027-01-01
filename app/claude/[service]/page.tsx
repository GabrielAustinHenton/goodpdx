import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BOOK_HREF, PHONE, TEL } from '../content'
import { SERVICES } from '../services'
import { QUESTIONS } from '../questions/questions'
import { IN_PERSON_TEXT, JsonLd, pageMeta, serviceData } from '../seo'
import { band, wrap, h1, h2, Btn, Pin } from '../ui'

type Props = { params: Promise<{ service: string }> }

// Any other /claude/<name> address is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }))
}

async function find(params: Props['params']) {
  const { service } = await params
  return SERVICES.find((s) => s.slug === service)
}

export async function generateMetadata({ params }: Props) {
  const s = await find(params)
  return s ? pageMeta({ path: `/claude/${s.slug}`, title: s.title, description: s.description }) : {}
}

export default async function ServicePage({ params }: Props) {
  const s = await find(params)
  if (!s) notFound()
  const others = SERVICES.filter((o) => o.slug !== s.slug)
  const questions = QUESTIONS.filter((q) => q.services.includes(s.slug))

  return (
    <>
      <JsonLd data={serviceData(s)} />
      <section className={band}>
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-5 pt-6 md:pt-0">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/claude" className="underline">Automation for local businesses</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{s.name}</li>
            </ol>
          </nav>
          <h1 className={`${h1} max-w-[20ch]`}>{s.h1}</h1>
          <p className="text-lg text-gray-600 mb-7 max-w-[68ch]">{s.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Btn href={BOOK_HREF}>Get a free consultation</Btn>
            <Btn href={TEL} alt>Call {PHONE}</Btn>
          </div>
        </div>
      </section>

      <section className={`${band} bg-[#f8f7f4]`}>
        <div className={wrap}>
          <h2 className={h2}>{s.jobsTitle}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 mt-8">
            {s.jobs.map(([title, text]) => (
              <div key={title} className="border-t-2 border-[#1d4a2f] pt-4">
                <h3 className="font-bold text-lg mb-1">{title}</h3>
                <p className="text-gray-700">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={band}>
        <div className={wrap}>
          <h2 className={h2}>{s.guideTitle}</h2>
          <p className="text-lg text-gray-600 max-w-[68ch]">{s.guideIntro}</p>
          <dl className="mt-8 max-w-4xl">
            {s.guide.map(([title, text]) => (
              <div key={title} className="grid md:grid-cols-[1fr_1.6fr] gap-x-8 gap-y-1 border-t border-gray-300 py-5">
                <dt className="font-bold text-lg">{title}</dt>
                <dd className="text-gray-700">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-2xl bg-[#e8ede6] p-6 max-w-4xl text-gray-800">{s.notFor}</p>
        </div>
      </section>

      <section className={`${band} bg-[#1d4a2f] text-white`}>
        <div className={`${wrap} flex flex-col sm:flex-row gap-6 items-start`}>
          <Pin />
          <div>
            <h2 className={h2}>Meet online, or I&apos;ll come to you in Oregon.</h2>
            <p className="text-lg text-green-50/90 mb-6 max-w-[68ch]">
              If you&apos;re in Oregon, I can come to you, including in Portland, {IN_PERSON_TEXT}. In Vancouver, WA, we meet online. The first consultation takes 30 minutes and is free either way. You get a written recommendation and price within 24 hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Btn href={BOOK_HREF}>Pick a time</Btn>
              <Btn href="/claude/packages" alt dark>See packages and prices</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className={band}>
        <div className={`${wrap} grid lg:grid-cols-[1.6fr_1fr] gap-12`}>
          <div>
            <h2 className={h2}>Common questions</h2>
            {s.faqs.map(([q, a]) => (
              <div key={q} className="border-t border-gray-300 py-4">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-1 text-gray-700">{a}</p>
              </div>
            ))}
            {questions.length > 0 && (
              <div className="border-t border-gray-300 py-4">
                <h3 className="font-semibold mb-2">Longer answers</h3>
                <ul className="space-y-2">
                  {questions.map((q) => (
                    <li key={q.slug}><Link href={`/claude/questions/${q.slug}`} className="text-[#1d4a2f] underline">{q.question}</Link></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Other ways I can help</h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug} className="border-t border-gray-300 py-4">
                  <Link href={`/claude/${o.slug}`} className="font-semibold text-[#1d4a2f] underline">{o.name}</Link>
                  <p className="mt-1 text-gray-600">{o.card}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
