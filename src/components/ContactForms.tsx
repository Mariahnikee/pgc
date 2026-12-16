import type { ReactNode } from 'react'
import { contactEmail } from '../content/site'
import { useEmailForm, type FormStatus } from '../lib/sendForm'
import { Button } from './ui'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cream/45">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'mt-2 block w-full border-b border-line-dark bg-transparent pb-3 text-[11px] text-cream placeholder:text-cream/40 focus:border-cream/40 focus:outline-none'

function Status({ status, sent }: { status: FormStatus; sent: string }) {
  const text = {
    idle: '',
    sending: 'Sending…',
    sent,
    error: `Sorry, that couldn’t be sent. Please try again, or email us at ${contactEmail}.`,
  }[status]
  return (
    <p role="status" className="mt-4 text-[11px] text-gold-light empty:hidden">
      {text}
    </p>
  )
}

const defaultPrayerBody = 'If there is something you would like us to pray about, you can share it with our team below.'
const defaultNewsletterBody =
  'Receive PGC updates such as sermon releases, upcoming events, and news about ways to connect. We’ll send the emails directly to your inbox!'

export default function ContactForms({
  prayerBody = defaultPrayerBody,
  newsletterBody = defaultNewsletterBody,
}: {
  prayerBody?: string
  newsletterBody?: string
}) {
  const prayer = useEmailForm('Website prayer request')
  // TODO(PGC): no newsletter tool chosen yet, so sign-ups are emailed to the church inbox for now.
  const newsletter = useEmailForm('Website newsletter sign-up')

  return (
    <section id="contact" className="grid grid-cols-1 bg-ink-2 md:grid-cols-2">
      <form id="prayer" onSubmit={prayer.onSubmit} className="px-8 py-[56px] md:px-[42px] md:pt-[52px] md:pb-[46px]">
        <h2 className="font-serif text-[22px] text-cream md:text-[19px]">How can we pray for you?</h2>
        <p className="mt-1.5 text-[11px] text-muted-dark md:text-[9px]">{prayerBody}</p>
        <p className="mt-1 text-[11px] text-muted-dark md:text-[9px]">
          Requests are emailed to the PGC team. You can leave your name blank.
        </p>
        <div className="mt-6 space-y-5 md:mt-[14px] md:space-y-[18px]">
          <Field label="Your name (optional)">
            <input name="name" placeholder="Your name" className={inputClass} />
          </Field>
          <Field label="Prayer request">
            <textarea required name="request" rows={2} placeholder="Share what's on your heart…" className={`${inputClass} resize-none`} />
          </Field>
        </div>
        <Button
          type="submit"
          variant="peach"
          disabled={prayer.status === 'sending'}
          className="mt-7 px-5 py-3 text-[10px] md:mt-[22px] md:px-[18px] md:py-[9px] md:text-[9px]"
        >
          Send Prayer Request
        </Button>
        <Status status={prayer.status} sent="Thank you — your prayer request has been received." />
      </form>

      <form
        onSubmit={newsletter.onSubmit}
        className="border-t border-line-dark px-8 py-[56px] md:border-t-0 md:border-l md:px-[42px] md:pt-[52px] md:pb-[46px]"
      >
        <h2 className="font-serif text-[22px] text-cream md:text-[19px]">Stay in the loop.</h2>
        <p className="mt-1.5 text-[11px] text-muted-dark md:text-[9px]">{newsletterBody}</p>
        <div className="mt-6 md:mt-[14px]">
          <Field label="Email address">
            <div className="flex items-end gap-3">
              <input required type="email" name="email" placeholder="Enter your email address" className={inputClass} />
              <Button
                type="submit"
                variant="outline"
                disabled={newsletter.status === 'sending'}
                className="shrink-0 px-5 py-3 text-[10px] md:text-[9px]"
              >
                Subscribe
              </Button>
            </div>
          </Field>
          <Status status={newsletter.status} sent="You're on the list. Welcome!" />
        </div>
        <div className="mt-8 md:mt-[24px]">
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-cream/45">Willing to serve at PGC?</p>
          <p className="mt-2 text-[11px] text-cream/70 md:text-[10px]">
            Tell us which team you’re interested in, and we’ll proceed from there.
          </p>
        </div>
        <Button href="/get-involved#serve-teams" variant="outline" className="mt-5 px-5 py-3 text-[10px] md:mt-[14px] md:text-[9px]">
          Explore Serving Opportunities
        </Button>
      </form>
    </section>
  )
}
