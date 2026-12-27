'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BOOK_HREF, FORM_HREF } from '../content'
import { h1, h2, Btn } from '../ui'
import { QUESTIONS, INVITE, DISCLAIMER, getResult } from './data'

const CONTACT = QUESTIONS.length
const focusTarget = 'outline-none scroll-mt-48 md:scroll-mt-60'
const button = 'inline-flex items-center justify-center min-h-12 px-6 rounded-xl font-semibold bg-[#d47c2f] text-white hover:bg-[#b9661f] disabled:opacity-60 cursor-pointer'
const input = 'w-full min-h-12 rounded-xl border-2 border-gray-300 bg-white px-3 py-2.5 text-base focus:border-[#1d4a2f] focus:outline-none'

type Step = 'start' | number | 'result'

export default function Quiz() {
  const [step, setStep] = useState<Step>('start') // a number is a question; CONTACT is the email step
  const [answers, setAnswers] = useState<number[]>([])
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const [copySent, setCopySent] = useState(true)
  const heading = useRef<HTMLHeadingElement>(null)

  // Move focus to each new screen, and scroll its heading clear of the sticky site header.
  useEffect(() => {
    if (step === 'start') return
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'start' })
  }, [step])

  function answer(question: number, option: number) {
    setAnswers((prev) => {
      const next = [...prev]
      next[question] = option
      return next
    })
    setStep(question + 1)
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setSending(true)
    setProblem('')
    try {
      const res = await fetch('/claude/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          company_site: form.get('company_site'),
          answers,
        }),
      })
      if (res.status === 400) {
        setProblem('Please check your first name and email, then try again.')
        return
      }
      // Any other failure is on our side, so people still get the score they earned.
      setCopySent(res.ok && (await res.json()).copySent === true)
      setStep('result')
    } catch {
      setCopySent(false)
      setStep('result')
    } finally {
      setSending(false)
    }
  }

  if (step === 'start') {
    return (
      <div className="max-w-3xl pt-6 md:pt-0">
        <h1 className={h1}>How much of your paperwork could run itself?</h1>
        <p className="text-lg text-gray-600 mb-7">
          Answer 8 quick questions. You&apos;ll get a score out of 100 and one task to take off your plate first. We&apos;ll ask for your first name and email before showing your score.
        </p>
        <button type="button" onClick={() => setStep(0)} className={button}>Get my score</button>
        <p className="mt-5 text-sm text-gray-600">Free, from Good PDX in Portland.</p>
      </div>
    )
  }

  if (step === 'result') {
    const r = getResult(answers)
    return (
      <div className="max-w-3xl pt-6 md:pt-0">
        <h1 ref={heading} tabIndex={-1} className={focusTarget}>
          <span className="block font-semibold text-gray-600 mb-1">Your paperwork score</span>
          <span className="block text-6xl font-bold text-[#1d4a2f] leading-none mb-6">
            {r.score}<span className="text-2xl font-semibold text-gray-600"> out of 100</span>
          </span>
        </h1>
        <h2 className={h2}>{r.title}</h2>
        <p className="text-lg text-gray-700 mb-3">{r.text}</p>
        <p className="text-sm text-gray-600 mb-8">A higher score means more paperwork that could be handed off.</p>

        <div className="border-t-2 border-[#1d4a2f] pt-4 mb-8">
          <h3 className="font-bold text-xl mb-1">Start here: {r.taskName}</h3>
          <p className="text-gray-700">{r.taskText}</p>
          {r.note && <p className="mt-3 text-gray-700">{r.note}</p>}
        </div>

        <div className="rounded-2xl bg-[#e8ede6] p-6 mb-6">
          <h3 className="font-bold text-xl mb-2">{INVITE.title}</h3>
          <p className="text-gray-700 mb-5">{INVITE.text}</p>
          <Btn href={BOOK_HREF}>{INVITE.button}</Btn>
          <p className="mt-4 text-gray-700">{INVITE.backup} <Link href={FORM_HREF} className="underline">{INVITE.backupLink}</Link>.</p>
        </div>

        <p role="status" className="text-sm text-gray-600 mb-2">
          {copySent ? 'A copy is on its way to your email.' : 'Sorry, we couldn’t email your copy. You may want to save this page.'}
        </p>
        <p className="text-sm text-gray-600">{DISCLAIMER}</p>
      </div>
    )
  }

  const back = (
    <button
      type="button"
      onClick={() => setStep(step === 0 ? 'start' : step - 1)}
      className="inline-flex items-center gap-1.5 min-h-12 font-semibold text-[#1d4a2f] underline cursor-pointer"
    >
      <ArrowLeft size={16} aria-hidden="true" /> Back
    </button>
  )

  if (step === CONTACT) {
    return (
      <div className="max-w-xl pt-6 md:pt-0">
        <h1 ref={heading} tabIndex={-1} className={`${h2} ${focusTarget}`}>Your score is ready. Where should I send a copy?</h1>
        <form onSubmit={submit} className="grid gap-4">
          {/* Spam trap: real people leave this empty */}
          <p className="hidden" aria-hidden="true">
            <label>Leave this empty <input name="company_site" tabIndex={-1} autoComplete="off" /></label>
          </p>
          <label className="grid gap-1.5 font-medium">First name<input name="name" autoComplete="given-name" required maxLength={40} className={input} /></label>
          <label className="grid gap-1.5 font-medium">Email<input name="email" type="email" autoComplete="email" required maxLength={200} className={input} /></label>
          {problem && <p role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-800 p-3">{problem}</p>}
          <div className="flex items-center gap-6">
            <button type="submit" disabled={sending} className={button}>{sending ? 'One moment…' : 'Show my score'}</button>
            {back}
          </div>
          <p className="text-sm text-gray-600">
            Your score appears on the next screen, and a copy goes to your email. Gabriel from Good PDX may follow up about your answers. No newsletter, and we don&apos;t sell your information. <Link href="/privacy" className="underline">Privacy</Link>
          </p>
        </form>
      </div>
    )
  }

  const q = QUESTIONS[step]
  return (
    <div className="max-w-2xl pt-6 md:pt-0">
      <p className="text-sm font-semibold text-gray-600 mb-2">Question {step + 1} of {QUESTIONS.length}</p>
      <div className="h-2 rounded-full bg-[#e8ede6] mb-6" aria-hidden="true">
        <div className="h-2 rounded-full bg-[#1d4a2f] transition-[width]" style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} />
      </div>
      <h1 ref={heading} tabIndex={-1} className={`text-2xl md:text-3xl font-bold leading-tight mb-5 ${focusTarget}`}>{q.text}</h1>
      <ul className="grid gap-3 mb-4">
        {q.options.map((option, i) => {
          const chosen = answers[step] === i
          return (
            <li key={option}>
              <button
                type="button"
                aria-pressed={chosen}
                onClick={() => answer(step, i)}
                className={`w-full min-h-12 rounded-xl border-2 px-4 py-3 text-left font-medium cursor-pointer hover:border-[#1d4a2f] ${chosen ? 'border-[#1d4a2f] bg-[#e8ede6]' : 'border-gray-300 bg-white'}`}
              >
                {option}
              </button>
            </li>
          )
        })}
      </ul>
      {back}
    </div>
  )
}
