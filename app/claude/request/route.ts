// Receives the "Request a consultation" form on /claude/schedule and emails it to Gabriel.
//
// Email is sent with Resend (https://resend.com). Set these in Vercel > Settings > Environment Variables:
//   RESEND_API_KEY      required, from resend.com/api-keys
//   CONSULT_TO_EMAIL    optional, inbox for requests (default gabriel@goodpdx.com)
//   CONSULT_FROM_EMAIL  optional, sender on a domain verified in Resend
//                       (default "Good PDX website <no-reply@goodpdx.com>")
import { EMAIL } from '../content'

const FIELDS: [string, string][] = [
  ['name', 'Name'],
  ['business', 'Business'],
  ['phone', 'Phone'],
  ['email', 'Email'],
  ['address', 'Address'],
  ['type', 'Type of business'],
  ['size', 'Employees'],
  ['suite', 'Office suite'],
  ['package', 'Package interest'],
  ['where', 'Meet'],
  ['times', 'Best times'],
]

function field(form: FormData, key: string, max = 1000) {
  const v = form.get(key)
  return typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : ''
}

function go(request: Request, path: string) {
  return Response.redirect(new URL(path, request.url), 303)
}

export async function POST(request: Request) {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return go(request, '/claude/schedule')
  }

  // Spam trap: bots fill the hidden field. Pretend it worked.
  if (field(form, 'company_site')) return go(request, '/claude/thanks')

  const name = field(form, 'name')
  const phone = field(form, 'phone')
  if (!name || !phone) return go(request, '/claude/schedule?error=1')

  const message = (typeof form.get('message') === 'string' ? (form.get('message') as string) : '').trim().slice(0, 4000)
  const lines = FIELDS.map(([key, labelText]) => `${labelText}: ${field(form, key)}`)
  const text = `New consultation request from GoodPDX.com/claude\n\n${lines.join('\n')}\n\nWhat they'd automate first:\n${message}\n`

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[claude/request] RESEND_API_KEY is not set; request not emailed:\n' + text)
    return go(request, '/claude/schedule?error=1')
  }

  const replyTo = field(form, 'email')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONSULT_FROM_EMAIL || 'Good PDX website <no-reply@goodpdx.com>',
      to: [process.env.CONSULT_TO_EMAIL || EMAIL],
      subject: `Consultation request: ${name}${field(form, 'business') ? ` (${field(form, 'business')})` : ''}`,
      text,
      ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo) ? { reply_to: replyTo } : {}),
    }),
  }).catch((err) => {
    console.error('[claude/request] Resend request failed', err)
    return null
  })

  if (!res || !res.ok) {
    if (res) console.error('[claude/request] Resend error', res.status, await res.text())
    return go(request, '/claude/schedule?error=1')
  }

  return go(request, '/claude/thanks')
}

export function GET(request: Request) {
  return go(request, '/claude/schedule')
}
