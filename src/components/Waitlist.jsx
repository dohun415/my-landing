import { useState } from 'react'
import content from '../content.js'

const storageKey = 'majoritybot-waitlist'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const saved = window.localStorage.getItem(storageKey)
    if (saved === null) {
      return { emails: [], readError: false }
    }

    const parsed = JSON.parse(saved)
    if (
      !Array.isArray(parsed) ||
      parsed.some((email) => typeof email !== 'string')
    ) {
      return { emails: [], readError: true }
    }

    return {
      emails: parsed.map((email) => email.trim().toLowerCase()).filter(Boolean),
      readError: false,
    }
  } catch {
    return { emails: [], readError: true }
  }
}

function Waitlist() {
  const [stored] = useState(readWaitlist)
  const [emails, setEmails] = useState(stored.emails)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(stored.readError ? 'storageError' : '')
  const messages = content.waitlist

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!emailPattern.test(normalizedEmail)) {
      setStatus('error')
      return
    }

    if (emails.includes(normalizedEmail)) {
      setStatus('duplicate')
      return
    }

    const updatedEmails = [...emails, normalizedEmail]
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updatedEmails))
      setEmails(updatedEmails)
      setEmail('')
      setStatus('done')
    } catch {
      setStatus('storageError')
    }
  }

  const statusMessage = messages[status]

  return (
    <section className="waitlist-section" id={messages.id}>
      <div className="waitlist-inner page-width">
        <div className="waitlist-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <path
              d="M8 13.5h32v22H8z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="m9 15 15 12 15-12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="waitlist-content">
          <div className="section-heading">
            <p className="eyebrow">{messages.eyebrow}</p>
            <h2>{messages.title}</h2>
            <p className="section-description">{messages.description}</p>
          </div>
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="waitlist-email">{messages.inputLabel}</label>
            <input
              autoComplete="email"
              id="waitlist-email"
              inputMode="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder={messages.inputPlaceholder}
              type="email"
              value={email}
            />
            <button type="submit">{messages.submitLabel}</button>
          </form>
          {statusMessage && (
            <p className="waitlist-message" role="status" aria-live="polite">
              {statusMessage}
            </p>
          )}
          <p className="waitlist-count">
            {messages.count.replace('{count}', String(emails.length))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
