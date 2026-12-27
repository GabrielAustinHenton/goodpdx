// Questions, scoring and results for the paperwork quiz at /claude/quiz.
// The page, the emailed copy and the lead email all read from here.
export type Question = {
  id: string
  short: string // label in the email to Gabriel
  text: string
  options: string[]
  points?: number[] // same order as options; questions without points are not scored
}

const POINTS = [0, 7, 14, 20]

export const QUESTIONS: Question[] = [
  {
    id: 'type',
    short: 'Type of business',
    text: 'What kind of business do you run?',
    options: ['Trades (plumbing, HVAC, electrical)', 'Dental or health office', 'Salon, barber or spa', 'Restaurant, cafe or food cart', 'Retail or online shop', 'Real estate, cleaning or landscaping', 'Something else'],
  },
  {
    id: 'size',
    short: 'People',
    text: 'How many people work there, including you?',
    options: ['1 to 10', '11 to 50', '51 to 300', 'More than 300'],
  },
  {
    id: 'hours',
    short: 'Paperwork hours a week',
    text: 'How many hours a week do you and your team spend on paperwork?',
    options: ['Under 2', '2 to 5', '6 to 10', 'More than 10'],
    points: POINTS,
  },
  {
    id: 'documents',
    short: 'Routine documents',
    text: 'How do you make routine documents, like quotes, letters and reports?',
    options: ['Software fills them in', 'We use templates', 'We copy an old one and edit it', 'We start from scratch'],
    points: POINTS,
  },
  {
    id: 'reminders',
    short: 'Reminders',
    text: 'How do reminders go out, like late invoices or upcoming appointments?',
    options: ['Automatically', 'Someone sends them on a schedule', 'When someone remembers', 'They mostly don’t'],
    points: POINTS,
  },
  {
    id: 'retyping',
    short: 'Typing things twice',
    text: 'How often does someone type the same information into two places?',
    options: ['Almost never', 'A few times a month', 'Every week', 'Every day'],
    points: POINTS,
  },
  {
    id: 'newCustomers',
    short: 'New customers',
    text: 'What happens when a new customer gets in touch?',
    options: ['They get a reply and a follow-up automatically', 'Someone replies the same day', 'It can take a day or two', 'Some slip through the cracks'],
    points: POINTS,
  },
  {
    id: 'first',
    short: 'Would hand off first',
    text: 'Which job would you hand off first?',
    options: ['Chasing late invoices', 'Writing quotes and estimates', 'Following up with new customers', 'Scheduling and appointment reminders', 'Copying information between apps', 'Pulling together reports'],
  },
]

const BANDS = [
  {
    min: 67,
    title: 'Your paperwork is doing too much of the driving',
    text: 'A lot of your week depends on someone typing, remembering or chasing. That also means you have plenty of places to start. Begin with the job below.',
  },
  {
    min: 34,
    title: 'A few jobs are ready to hand off',
    text: 'You have some good habits, but people are still doing work that software could start for them. Fix one job first, see how it goes, then pick the next.',
  },
  {
    min: 0,
    title: 'You’re already running lean',
    text: 'Most of your routine work is under control. You may not need much help. If one job still bugs you, start with the one below and leave the rest alone.',
  },
]

// Same order as the options of the "first" question.
const FIRST_TASKS = [
  'Have Claude draft a polite reminder for each overdue invoice. You read it, then approve it before it goes out.',
  'Give Claude your prices and a few past quotes. It drafts the next one, and you check the numbers before sending.',
  'Set up an automatic first reply, plus a reminder to you if nobody has followed up in two days.',
  'Let customers book from a calendar link, with reminders that send on their own.',
  'Pick the one form you retype most. Connect it so the details land in the second app without retyping.',
  'Have Claude draft a weekly summary from your sales or spreadsheet data. You check it against the source.',
]

const HEALTH_NOTE = 'We work on the business side only, such as billing reports and vendor paperwork. Patient records stay out.'

// Same order as the options of the "size" question. Only Gabriel sees this.
const PACKAGE_BY_SIZE = ['Starter', 'Business', 'Full Ops', 'None, larger than you serve']

export const INVITE = {
  title: 'Want to see what this would look like in your business?',
  text: 'Book a free 30-minute consultation. We can meet online, or I can come to you if you’re in Oregon. We’ll go through your answers and pick one job to start with.',
  button: 'Pick a time',
  backup: 'Rather not use the calendar?',
  backupLink: 'Send me a message instead',
}

export const DISCLAIMER = 'This score is a quick guide based on your answers, not a formal assessment. Good PDX is independent and not affiliated with Anthropic.'

// Answers are option positions, one per question, in the order of QUESTIONS.
export function isComplete(answers: unknown): answers is number[] {
  return (
    Array.isArray(answers) &&
    answers.length === QUESTIONS.length &&
    QUESTIONS.every((q, i) => Number.isInteger(answers[i]) && answers[i] >= 0 && answers[i] < q.options.length)
  )
}

export function getResult(answers: number[]) {
  const pick = (id: string) => answers[QUESTIONS.findIndex((q) => q.id === id)]
  const score = QUESTIONS.reduce((sum, q, i) => sum + (q.points?.[answers[i]] ?? 0), 0)
  const band = BANDS.find((b) => score >= b.min)!
  const first = pick('first')
  return {
    score,
    title: band.title,
    text: band.text,
    taskName: QUESTIONS.find((q) => q.id === 'first')!.options[first],
    taskText: FIRST_TASKS[first],
    note: pick('type') === 1 ? HEALTH_NOTE : null,
    suggestedPackage: PACKAGE_BY_SIZE[pick('size')],
  }
}
