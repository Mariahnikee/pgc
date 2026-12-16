import { useState, type FormEvent } from 'react'
import { contactEmail } from '../content/site'

// Form submissions are emailed to the church inbox through FormSubmit (https://formsubmit.co).
// The very first submission makes FormSubmit send a one-time activation email to that inbox;
// nothing is delivered until someone at PGC clicks the link in it.
const endpoint = `https://formsubmit.co/ajax/${contactEmail}`

export type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

async function sendForm(subject: string, form: HTMLFormElement) {
  const data = Object.fromEntries(new FormData(form).entries())
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...data, _subject: subject, _template: 'table', _captcha: 'false' }),
  })
  const body = (await res.json().catch(() => null)) as { success?: string | boolean } | null
  if (!res.ok || String(body?.success) !== 'true') throw new Error(`Form submission failed (${res.status})`)
}

/** Submit handler + status for a form that emails the church. `subject` can depend on the form's fields. */
export function useEmailForm(subject: string | ((form: HTMLFormElement) => string)) {
  const [status, setStatus] = useState<FormStatus>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      await sendForm(typeof subject === 'function' ? subject(form) : subject, form)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return { status, onSubmit }
}
