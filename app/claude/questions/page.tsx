import Link from 'next/link'
import { BOOK_HREF, PHONE, TEL } from '../content'
import { pageMeta } from '../seo'
import { band, wrap, h1, Btn } from '../ui'
import { QUESTIONS } from './questions'

export const metadata = pageMeta({
  path: '/claude/questions',
  title: 'Claude for Small Business: Questions Answered',
  description: 'Plain answers for small business owners: who can set up Claude in Portland, what it costs, whether it’s safe, how to do it yourself and how it compares.',
})

export default function Questions() {
  return (
    <section className={band}>
      <div className={wrap}>
        <h1 className={`${h1} max-w-[20ch] pt-6 md:pt-0`}>Questions owners ask about Claude</h1>
        <p className="text-lg text-gray-600 max-w-[60ch]">Short answers first, with the details and sources one click away.</p>
        <ul className="mt-10 max-w-4xl border-b border-gray-300">
          {QUESTIONS.map((q) => (
            <li key={q.slug} className="border-t border-gray-300 py-6">
              <h2 className="text-xl md:text-2xl font-bold leading-snug tracking-tight mb-2">
                <Link href={`/claude/questions/${q.slug}`} className="text-[#1d4a2f] underline underline-offset-4">{q.question}</Link>
              </h2>
              <p className="text-gray-700 max-w-[70ch]">{q.answer}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 mb-5 text-lg text-gray-700">Have a different question? Ask me at a free 30-minute consultation.</p>
        <div className="flex flex-wrap gap-3">
          <Btn href={BOOK_HREF}>Pick a time</Btn>
          <Btn href={TEL} alt>Call {PHONE}</Btn>
        </div>
      </div>
    </section>
  )
}
