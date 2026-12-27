export const metadata = {
  title: 'Privacy Policy — Good PDX',
  description: 'How Good PDX collects, uses and protects the information you share with us.',
  alternates: { canonical: 'https://www.goodpdx.com/privacy' },
}

const UPDATED = 'December 26, 2026'
const EMAIL = 'gabriel@goodpdx.com'

export default function PrivacyPage() {
  return (
    <article className="px-5 py-14 md:py-20">
      <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#0f2a1a] [&_h2]:mt-10 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_p]:mb-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#0f2a1a] mb-3">Privacy Policy</h1>
        <p className="text-sm text-gray-500">Last updated {UPDATED}</p>

        <p>
          Good PDX LLC (&quot;Good PDX,&quot; &quot;we&quot;) runs goodpdx.com, including our Portland guide and our business automation
          service at goodpdx.com/claude. This page explains what information we collect, why, and the choices you have.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <b>Consultation requests.</b> When you use the &quot;Request a consultation&quot; form, we collect your name, business name, phone number,
            email, business address or neighborhood, business type, number of employees, and anything you write in the form.
          </li>
          <li>
            <b>Paperwork quiz.</b> When you finish the quiz, we collect your first name, email, answers and score. We email you a
            copy of your score and may follow up about your answers. You can tell us to stop at any time.
          </li>
          <li>
            <b>Bookings.</b> When you book a consultation through our calendar, Calendly collects your name, email, the time you
            picked, and the location or phone number you give for the meeting.
          </li>
          <li>
            <b>Accounts.</b> If you create a Good PDX account, we store your name, email address and sign-in details so you can sign in.
          </li>
          <li>
            <b>Emails and calls.</b> If you email, call or text us, we keep that conversation so we can reply and follow up.
          </li>
          <li>
            <b>Basic technical data.</b> Like most websites, our hosting provider records standard request logs, such as IP address,
            browser type and pages requested, to keep the site running and secure.
          </li>
        </ul>
        <p>We don&apos;t use advertising trackers on this site, and we don&apos;t sell your information.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your request, schedule a consultation and prepare a recommendation</li>
          <li>To provide and support services you buy from us</li>
          <li>To run your account and keep the site secure</li>
          <li>To meet legal, tax and accounting obligations</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>We share information only with the service providers that help us run the site, and only for that purpose:</p>
        <ul>
          <li><b>Vercel</b> hosts the website.</li>
          <li><b>Clerk</b> handles account sign-up and sign-in.</li>
          <li><b>Resend</b> delivers consultation requests and quiz results to us, and emails you your quiz score.</li>
          <li><b>Calendly</b> runs our booking calendar.</li>
          <li><b>Supabase</b> stores site content.</li>
          <li><b>Google</b> provides business listings shown in our directory.</li>
        </ul>
        <p>We may also share information if the law requires it, or to protect the rights and safety of Good PDX or others.</p>

        <h2>Client business data</h2>
        <p>
          When we set up automations for your business, we work inside your own accounts, such as Claude, Microsoft 365 or QuickBooks.
          We access only what the work needs, we don&apos;t copy your business data into our own systems, and the access is yours to remove
          at any time. The specifics are covered in your service agreement.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep consultation requests and messages for as long as needed to follow up and serve you, and client records as long as tax and
          business rules require. You can ask us to delete your information at any time.
        </p>

        <h2>Your choices</h2>
        <ul>
          <li>Ask what information we have about you, or ask us to correct or delete it</li>
          <li>Delete your account from the My Account page, or ask us to do it</li>
          <li>Tell us to stop contacting you</li>
        </ul>
        <p>
          Email <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a> and we&apos;ll respond within 30 days.
        </p>

        <h2>Children</h2>
        <p>This site is not directed to children under 13, and we don&apos;t knowingly collect their information.</p>

        <h2>Changes</h2>
        <p>If we change this policy, we&apos;ll update the date at the top of this page.</p>

        <h2>Contact</h2>
        <p>
          Good PDX LLC · Portland, Oregon · <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>
        </p>
      </div>
    </article>
  )
}
