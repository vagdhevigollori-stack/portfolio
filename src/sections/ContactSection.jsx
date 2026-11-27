import { useState } from 'react'
import isConfiguredLink from '../utils/isConfiguredLink.js'

const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

function validate(values, copy) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (name.length < 2) errors.name = copy.validation.nameMin
  else if (name.length > 80) errors.name = copy.validation.nameMax

  if (email.length > 254) errors.email = copy.validation.emailMax
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = copy.validation.emailInvalid

  if (message.length < 10) errors.message = copy.validation.messageMin
  else if (message.length > 5000) errors.message = copy.validation.messageMax

  return errors
}

function translateServerErrors(fieldErrors, copy) {
  if (!fieldErrors || typeof fieldErrors !== 'object') return {}
  return Object.fromEntries(
    ['name', 'email', 'message']
      .filter((field) => Array.isArray(fieldErrors[field]) && fieldErrors[field].length > 0)
      .map((field) => {
        const code = fieldErrors[field][0]
        return [field, copy.validation[code] || copy.validation.fallback]
      }),
  )
}

export default function ContactSection({ title, number, formCopy, links, ui }) {
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [slowRequest, setSlowRequest] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  async function submitForm(event) {
    event.preventDefault()
    const nextErrors = validate(values, formCopy)
    setErrors(nextErrors)
    setStatus('idle')
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setSlowRequest(false)
    const controller = new AbortController()
    const slowMessageTimer = window.setTimeout(() => setSlowRequest(true), 1500)
    const requestTimeout = window.setTimeout(() => controller.abort(), 90000)

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        const serverErrors = translateServerErrors(result.fieldErrors, formCopy)
        setErrors(serverErrors)
        setStatus('error')
        return
      }

      setValues({ name: '', email: '', message: '', website: '' })
      setErrors({})
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      window.clearTimeout(slowMessageTimer)
      window.clearTimeout(requestTimeout)
      setSlowRequest(false)
    }
  }

  const isSending = status === 'sending'

  return (
    <section aria-labelledby="contact-title" className="content-section page-width" id="contact">
      <div className="section-heading">
        <span aria-hidden="true" className="section-number">{number}</span>
        <h2 id="contact-title">{title}</h2>
      </div>

      <form aria-busy={isSending} className="contact-form" noValidate onSubmit={submitForm}>
        <div className="contact-fields">
          <div className="form-field">
            <label htmlFor="contact-name">{formCopy.labels.name}</label>
            <input
              autoComplete="name"
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              aria-invalid={Boolean(errors.name)}
              disabled={isSending}
              id="contact-name"
              maxLength={160}
              name="name"
              onChange={updateField}
              required
              value={values.name}
            />
            {errors.name && <p className="field-error" id="contact-name-error">{errors.name}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">{formCopy.labels.email}</label>
            <input
              autoComplete="email"
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              disabled={isSending}
              id="contact-email"
              maxLength={300}
              name="email"
              onChange={updateField}
              required
              type="email"
              value={values.email}
            />
            {errors.email && <p className="field-error" id="contact-email-error">{errors.email}</p>}
          </div>

          <div className="form-field form-field-wide">
            <label htmlFor="contact-message">{formCopy.labels.message}</label>
            <textarea
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              aria-invalid={Boolean(errors.message)}
              disabled={isSending}
              id="contact-message"
              maxLength={6000}
              name="message"
              onChange={updateField}
              required
              rows={6}
              value={values.message}
            />
            {errors.message && <p className="field-error" id="contact-message-error">{errors.message}</p>}
          </div>
        </div>

        <div aria-hidden="true" className="honeypot-field">
          <label htmlFor="contact-website">{formCopy.labels.honeypot}</label>
          <input
            autoComplete="off"
            id="contact-website"
            name="website"
            onChange={updateField}
            tabIndex={-1}
            value={values.website}
          />
        </div>

        <div className="form-actions">
          <button className="button button-primary" disabled={isSending} type="submit">
            {isSending ? formCopy.submitting : formCopy.submit}
          </button>
          {status === 'success' && <p className="form-success" role="status">{formCopy.success}</p>}
          {status === 'error' && <p className="form-failure" role="alert">{formCopy.failure}</p>}
          {isSending && slowRequest && <p className="form-pending" role="status">{formCopy.slowSending}</p>}
        </div>
      </form>
      {(isConfiguredLink(links.github) || isConfiguredLink(links.linkedin)) && (
        <div className="contact-social-links">
          {isConfiguredLink(links.github) && (
            <a href={links.github} rel="noreferrer" target="_blank">
              {ui.github}<span aria-hidden="true">↗</span>
            </a>
          )}
          {isConfiguredLink(links.linkedin) && (
            <a href={links.linkedin} rel="noreferrer" target="_blank">
              {ui.linkedin}<span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
      <div aria-hidden="true" className="section-rule" />
    </section>
  )
}
