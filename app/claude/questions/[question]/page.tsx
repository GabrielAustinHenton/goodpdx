import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BOOK_HREF, PHONE, TEL } from '../../content'
import { JsonLd, pageMeta, questionData } from '../../seo'
import { h1, h2, band, Btn } from '../../ui'
import { link } from '../parts'
import { QUESTIONS } from '../questions'

type Props = { params: Promise<{ question: string }> }

// Any other /claude/questions/<name> address is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ question: q.slug }))
}

async function find(params: Props['params']) {
  const { question } = await params
  return QUESTIONS.find((q) => q.slug === question)
}

export async function generateMetadata({ params }: Props) {
  const q = await find(params)
  return q ? pageMeta({ path: `/claude/questions/${q.slug}`, title: q.title, description: q.description }) : {}
}

export default async function QuestionPage({ params }: Props) {
  const q = await find(params)
  if (!q) notFound()
  const checked = new Date(`${q.checked}T12:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })

  return (
    <>
      <JsonLd data={questionData(q)} />
      <article className={band}>
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-5 pt-6 md:pt-0">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/claude" className="underline">Automation for local businesses</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/claude/questions" className="underline">Questions</Link></li>
            </ol>
          </nav>
          <h1 className={`${h1} text-balance`}>{q.question}</h1>
          <p className="text-xl leading-relaxed text-[#0f2a1a]">{q.answer}</p>
          <p className="mt-4 text-sm text-gray-600">From Good PDX in Portland, Oregon. Prices and facts checked <time dateTime={q.checked}>{checked}</time>.</p>
          {q.body}
          <section className="mt-12 border-t border-gray-300 pt-6">
            <h2 className="font-bold mb-2">Sources</h2>
            <ul className="space-y-1.5 text-gray-700">
              {q.sources.map(([name, url]) => <li key={url}><a href={url} className={link}>{name}</a></li>)}
            </ul>
          </section>
        </div>
      </article>

      <section className={`${band} bg-[#1d4a2f] text-white`}>
        <div className="max-w-3xl mx-auto">
          <h2 className={h2}>Want a second opinion on your setup?</h2>
          <p className="text-lg text-green-50/90 mb-6">The first consultation takes 30 minutes and is free, online or at your business in Oregon. You get a written recommendation and price within 24 hours.</p>
          <div className="flex flex-wrap gap-3">
            <Btn href={BOOK_HREF}>Pick a time</Btn>
            <Btn href={TEL} alt dark>Call {PHONE}</Btn>
          </div>
        </div>
      </section>

      <section className={band}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight mb-4">More questions</h2>
          <ul className="border-b border-gray-300">
            {QUESTIONS.filter((o) => o.slug !== q.slug).map((o) => (
              <li key={o.slug} className="border-t border-gray-300 py-4"><Link href={`/claude/questions/${o.slug}`} className={link}>{o.question}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
