// Receives a finished paperwork quiz. Emails the lead to Gabriel and a copy of the score to the person.
//
// Uses the same Resend settings as /claude/request, plus:
//   QUIZ_MAILING_ADDRESS  postal address for the footer of the score email. US law (CAN-SPAM) requires
//                         one on marketing email, so until this is set the copy leaves out the invitation
//                         to book. Keep the address in Vercel only: it must not be in this repo or on a page.
import { BOOKING_URL, EMAIL, FORM_HREF } from '../../content'
import { SITE } from '../../seo'
import { QUESTIONS, INVITE, DISCLAIMER, getResult, isComplete } from '../data'

const FROM = process.env.CONSULT_FROM_EMAIL || 'Good PDX <no-reply@goodpdx.com>'

// Slows down someone using the form to send mail to strangers. Memory is per server instance,
// so this is a speed bump, not a guarantee.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recent = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  if (recent.size > 1000) recent.clear()
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  times.push(now)
  recent.set(ip, times)
  return times.length > MAX_PER_WINDOW
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

async function send(apiKey: string, email: Record<string, unknown>) {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, ...email }),
    })
    if (!res.ok) console.error('[claude/quiz] Resend error', res.status, await res.text())
    return res.ok
  } catch (err) {
    console.error('[claude/quiz] Resend request failed', err)
    return false
  }
}

function scoreEmail(name: string, r: ReturnType<typeof getResult>) {
  const address = process.env.QUIZ_MAILING_ADDRESS?.replace(/\s+/g, ' ').trim()
  const link = BOOKING_URL || `${SITE}/claude/schedule`
  const optOut = 'Don’t want to hear from me again? Reply "stop" and I won’t email you.'

  const text = [
    `Hi ${name},`,
    `Your paperwork score is ${r.score} out of 100. A higher score means more paperwork that could be handed off.`,
    `${r.title}\n${r.text}`,
    `Start here: ${r.taskName}\n${r.taskText}`,
    r.note,
    address && `${INVITE.title}\n${INVITE.text}\n${INVITE.button}: ${link}\n${INVITE.backup} ${INVITE.backupLink}: ${SITE}${FORM_HREF}`,
    'Gabriel\nGood PDX',
    DISCLAIMER,
    address ? `${optOut}\nGood PDX LLC, ${address}` : optOut,
  ].filter(Boolean).join('\n\n')

  const p = (html: string, style = '') => `<p style="margin:0 0 16px;${style}">${html}</p>`
  const small = 'font-size:13px;color:#4b5563;'
  const html = `<div style="max-width:560px;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#0f2a1a">
${p(`Hi ${escapeHtml(name)},`)}
${p(`Your paperwork score is <b>${r.score} out of 100</b>. A higher score means more paperwork that could be handed off.`)}
${p(`<b>${r.title}</b><br>${r.text}`)}
${p(`<b>Start here: ${r.taskName}</b><br>${r.taskText}`)}
${r.note ? p(r.note) : ''}
${address ? p(`<b>${INVITE.title}</b><br>${INVITE.text}`) + p(`<a href="${link}" style="display:inline-block;padding:12px 24px;border-radius:12px;background:#1d4a2f;color:#ffffff;font-weight:bold;text-decoration:none">${INVITE.button}</a>`) + p(`${INVITE.backup} <a href="${SITE}${FORM_HREF}" style="color:#1d4a2f">${INVITE.backupLink}</a>.`) : ''}
${p('Gabriel<br>Good PDX')}
${p(DISCLAIMER, small)}
${p(optOut + (address ? `<br>Good PDX LLC, ${escapeHtml(address)}` : ''), small)}
</div>`

  return { subject: `Your paperwork score: ${r.score} out of 100`, text, html }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return Response.json({ error: 'invalid' }, { status: 400 })

  // Spam trap: bots fill the hidden field. Pretend it worked.
  if (body.company_site) return Response.json({ copySent: true })

  // Letters, spaces, hyphens, periods and apostrophes only, so the name can't carry a link or message.
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (
    !/^[\p{L}\p{M}][\p{L}\p{M} .'’-]{0,39}$/u.test(name) ||
    /\.\p{L}/u.test(name) ||
    email.length > 200 ||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
    !isComplete(body.answers)
  ) {
    return Response.json({ error: 'invalid' }, { status: 400 })
  }

  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown')) {
    return Response.json({ copySent: false }, { status: 429 })
  }

  const answers: number[] = body.answers
  const r = getResult(answers)
  const lead = [
    'New paperwork quiz result from GoodPDX.com/claude/quiz',
    `First name: ${name}\nEmail: ${email}\nScore: ${r.score} out of 100 (${r.title})\nSuggested package: ${r.suggestedPackage}`,
    QUESTIONS.map((q, i) => `${q.short}: ${q.options[answers[i]]}`).join('\n'),
    'Reply to this email to write to them.',
  ].join('\n\n')

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[claude/quiz] RESEND_API_KEY is not set; quiz not emailed:\n' + lead)
    return Response.json({ copySent: false })
  }

  const [leadSent, copySent] = await Promise.all([
    send(apiKey, { to: [process.env.CONSULT_TO_EMAIL || EMAIL], reply_to: email, subject: `Quiz lead: ${name}, ${r.score} out of 100`, text: lead }),
    send(apiKey, { to: [email], reply_to: EMAIL, ...scoreEmail(name, r) }),
  ])
  if (!leadSent) console.error('[claude/quiz] Lead not emailed:\n' + lead)

  return Response.json({ copySent })
}
