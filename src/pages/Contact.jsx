import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setStatus({ type: '', text: '' })

    // simple email sanity check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ type: 'err', text: 'Please enter a valid email address.' })
      return
    }

    try {
      setSending(true)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok && data.ok) {
        setStatus({ type: 'ok', text: 'Thanks! Your message was sent.' })
        setForm({ name: '', email: '', message: '' })
      } else {
        throw new Error(data.error || 'Something went wrong.')
      }
    } catch (err) {
      setStatus({ type: 'err', text: err.message })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <h2>Contact</h2>
          <p className="muted">For internships, freelance or collaborations—drop a message.</p>
          <p><strong>Email:</strong> <a href="mailto:urja.shahh2@gmail.com">urja.shahh2@gmail.com</a></p>
        </div>

        <form className="form" onSubmit={submit}>
          <label>Name
            <input
              name="name"
              required
              placeholder="Your name"
              value={form.name}
              onChange={onChange}
            />
          </label>
          <label>Email
            <input
              name="email"
              required
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={onChange}
            />
          </label>
          <label>Message
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project"
              value={form.message}
              onChange={onChange}
            />
          </label>

          <button className="btn" type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send'}
          </button>

          {status.text && (
            <p className={status.type === 'ok' ? 'ok' : 'err'} style={{ marginTop: 8 }}>
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
