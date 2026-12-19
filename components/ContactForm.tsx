'use client'
import { FormEvent, useState } from 'react'
import { SITE } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { Reveal } from './Reveal'

const TYPES = ['Shopify store', 'WordPress website', 'Wix website', 'Next.js web app', 'Something else']

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [info, setInfo] = useState('')

  const read = (form: HTMLFormElement) => {
    const f = new FormData(form)
    return { name: String(f.get('name') || '').trim(), email: String(f.get('email') || '').trim(), type: String(f.get('type') || ''), msg: String(f.get('msg') || '').trim() }
  }
  const text = (d: ReturnType<typeof read>) => `Hi Ahsan, I'm ${d.name}.\nProject: ${d.type}\n\n${d.msg}${d.email ? `\n\nReply to: ${d.email}` : ''}`

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = read(form)
    if (!d.name || !d.msg) return setErr('Please add your name and a short message.')
    setErr('')
    setBusy(true)
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, website: String(new FormData(form).get('website') || '') }) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.ok) setErr(j.error || 'Could not send right now. Please use WhatsApp or email directly.')
      else { setSent(true); setInfo(`Sent from ${j.from} to ${j.to} (accepted: ${j.accepted}, rejected: ${j.rejected})`); form.reset() }
    } catch {
      setErr('Network error. Please try again or use WhatsApp.')
    }
    setBusy(false)
  }

  const whatsapp = (form: HTMLFormElement | null) => {
    if (!form) return
    const d = read(form)
    if (!d.name || !d.msg) return setErr('Please add your name and a short message.')
    setErr('')
    window.open(`${SITE.whatsapp}?text=${encodeURIComponent(text(d))}`, '_blank', 'noopener')
  }

  return (
    <Reveal delay={0.1} className="form-wrap">
            <form className="form" onSubmit={submit} noValidate>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <label>
                <span>Your name *</span>
                <input name="name" type="text" autoComplete="name" placeholder="John Carter" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" placeholder="john@company.com" />
              </label>
              <label>
                <span>What do you need?</span>
                <select name="type" defaultValue={TYPES[0]}>
                  {TYPES.map((t) => (<option key={t}>{t}</option>))}
                </select>
              </label>
              <label>
                <span>Message *</span>
                <textarea name="msg" rows={5} placeholder="Tell me about your project, goals and timeline…" required />
              </label>
              {err && <p className="form-err" role="alert">{err}</p>}
              <div className="form-actions">
                <button type="submit" disabled={busy} className="btn btn-accent" data-cursor="link"><span>{busy ? 'Sending…' : 'Send message'}</span><span className="arrow">→</span></button>
                <button type="button" className="btn btn-ghost btn-wa" onClick={(e) => whatsapp((e.currentTarget as HTMLButtonElement).form)} data-cursor="link"><BrandIcon name="WhatsApp" size={18} mono /><span>WhatsApp</span></button>
              </div>
              {sent ? <p className="form-ok" role="status">Thanks! Your message has been sent. I will get back to you soon.{info && <><br /><small>{info}</small></>}</p> : <p className="form-note">Your message goes straight to my inbox. Prefer chat? Use WhatsApp.</p>}
            </form>
          </Reveal>
  )
}
