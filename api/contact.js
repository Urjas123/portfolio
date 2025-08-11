// api/contact.js  (ESM)
import nodemailer from 'nodemailer'

// tiny validator
const isEmail = (x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(x || '').trim())

export default async function handler(req, res) {
  // only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    // body can be a string (edge/dev) or already parsed
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {})
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const message = String(body.message || '').trim()

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Missing fields' })
    }
    if (!isEmail(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email.' })
    }

    // --- SMTP config from env ---
    const host = process.env.SMTP_HOST           // e.g. smtp.gmail.com
    const port = Number(process.env.SMTP_PORT || 587) // 587 STARTTLS by default
    const explicitSecure = (process.env.SMTP_SECURE ?? '').toLowerCase()
    const secure = explicitSecure
      ? explicitSecure === 'true'
      : port === 465 // derive from port if not specified

    const user = process.env.SMTP_USER           // full email address
    const pass = process.env.SMTP_PASS           // 16-char Gmail App Password (no spaces)
    const from = process.env.SMTP_FROM || user   // e.g. "Portfolio <you@gmail.com>"
    const to = process.env.MAIL_TO || user       // your inbox

    if (!host || !user || !pass) {
      return res.status(500).json({ ok: false, error: 'Missing SMTP env vars' })
    }

    // --- Nodemailer transporter ---
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,                     // true for 465 (SSL), false for 587 (STARTTLS)
      auth: { user, pass },
      requireTLS: !secure,        // force STARTTLS when using 587
      connectionTimeout: 15000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
      tls: {
        minVersion: 'TLSv1.2',
        servername: host,         // SNI
      },
    })

    // Verify first to surface clear errors (bad creds, TLS, etc.)
    try {
      await transporter.verify()
    } catch (e) {
      return res.status(500).json({ ok: false, error: `SMTP verify failed: ${e.message}` })
    }

    // --- Send the email ---
    const info = await transporter.sendMail({
      from,                // already in "Name <email@...>" if you set SMTP_FROM
      to,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })

    return res.status(200).json({ ok: true, id: info.messageId })
  } catch (err) {
    return res.status(500).json({ ok: false, error: String(err?.message || err) })
  }
}
