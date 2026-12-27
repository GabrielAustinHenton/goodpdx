import { pageMeta } from '../seo'
import { band, wrap } from '../ui'
import Quiz from './Quiz'

export const metadata = pageMeta({
  path: '/claude/quiz',
  title: 'How Much of Your Paperwork Could Run Itself?',
  description: 'Answer 8 quick questions to get a paperwork score out of 100 and one task to take off your plate first. Free, from Good PDX in Portland.',
  share: { file: 'quiz-share.png', alt: 'How much of your paperwork could run itself? Take the free 2-minute quiz from Good PDX.' },
})

export default function QuizPage() {
  return (
    <section className={band}>
      <div className={wrap}>
        <Quiz />
      </div>
    </section>
  )
}
