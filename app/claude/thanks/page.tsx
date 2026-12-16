import { PHONE, TEL } from '../content'
import { band, wrap, h1, Btn } from '../ui'

export const metadata = {
  title: 'Request received',
  robots: { index: false },
}

export default function Thanks() {
  return (
    <section className={band}>
      <div className={`${wrap} max-w-3xl`}>
        <h1 className={h1}>Thanks, your request is in.</h1>
        <p className="text-lg text-gray-600 mb-7">
          I&apos;ll call or text to confirm a time within 1 business day. Need me sooner? Call or text <a href={TEL} className="font-bold underline">{PHONE}</a>.
        </p>
        <Btn href="/claude" alt>Back to overview</Btn>
      </div>
    </section>
  )
}
