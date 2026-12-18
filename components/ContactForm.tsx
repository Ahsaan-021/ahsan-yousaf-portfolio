'use client'
import { FormEvent, useState } from 'react'
import { SITE } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { Reveal } from './Reveal'

const TYPES = ['Shopify store', 'WordPress website', 'Next.js web app', 'Wix website', 'Webflow or Framer site', 'Something else']

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  const read = (form: HTMLFormElement) => {
    const f = new FormData(form)
    return { name: String(f.get('name') || '').trim(), email: String(f.get('email') || '').trim(), type: String(f.get('type') || ''), msg: String(f.get('msg') || '').trim() }
  }
  const text = (d: ReturnType<typeof read>) => `Hi Ahsan, I'm ${d.name}.\nProject: ${d.type}\n\n${d.msg}${d.email ? `\n\nReply to: ${d.email}` : ''}`

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = read(e.currentTarget)
    if (!d.name || !d.msg) return setErr('Please add your name and a short message.')
    setErr('')
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New project: ${d.type}`)}&body=${encodeURIComponent(text(d))}`
    setSent(true)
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
                <button type="submit" className="btn btn-accent" data-cursor="link"><span>Send by email</span><span className="arrow">→</span></button>
                <button type="button" className="btn btn-ghost btn-wa" onClick={(e) => whatsapp((e.currentTarget as HTMLButtonElement).form)} data-cursor="link"><BrandIcon name="WhatsApp" size={18} mono /><span>WhatsApp</span></button>
              </div>
              <p className="form-note">{sent ? 'Your email app should have opened. If not, write to ' + SITE.email : 'Opens your email app or WhatsApp with the message ready to send.'}</p>
            </form>
          </Reveal>
  )
}
