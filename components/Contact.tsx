'use client'
import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { SITE } from '@/lib/data'
import { Reveal, SplitLines } from './Reveal'

const TYPES = ['Shopify store', 'Next.js web app', 'WordPress website', 'Wix website', 'Something else']

export default function Contact() {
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
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="section-head">
          <p className="label"><span className="dot" /> Contact</p>
          <SplitLines className="display huge" lines={['Have a project', <>in mind? <em>Let&apos;s talk.</em></>]} />
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <Reveal>
              <a className="big-link" href={`mailto:${SITE.email}`} data-cursor="link">{SITE.email}</a>
              <a className="big-link sm" href={`tel:${SITE.phone.replace(/\s/g, '')}`} data-cursor="link">{SITE.phone}</a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="socials">
                <a href={SITE.whatsapp} target="_blank" rel="noreferrer" data-cursor="link">WhatsApp ↗</a>
                <a href={SITE.linkedin} target="_blank" rel="noreferrer" data-cursor="link">LinkedIn ↗</a>
                <a href={SITE.instagram} target="_blank" rel="noreferrer" data-cursor="link">Instagram ↗</a>
                <a href={SITE.facebook} target="_blank" rel="noreferrer" data-cursor="link">Facebook ↗</a>
              </div>
            </Reveal>
            <motion.div
              className="contact-photo"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden
            >
              <i />
              <img src="/me/casual.webp" alt="" loading="lazy" width={640} height={1647} />
            </motion.div>
          </div>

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
                <button type="submit" className="btn btn-accent" data-cursor="link">Send by email <span className="arrow">→</span></button>
                <button type="button" className="btn btn-ghost" onClick={(e) => whatsapp((e.currentTarget as HTMLButtonElement).form)} data-cursor="link">WhatsApp</button>
              </div>
              <p className="form-note">{sent ? 'Your email app should have opened. If not, write to ' + SITE.email : 'Opens your email app or WhatsApp with the message ready to send.'}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
