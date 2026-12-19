import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const hits = new Map<string, number[]>()
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string))

export async function POST(req: Request) {
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 }) }

  if (b.website) return NextResponse.json({ ok: true }) // honeypot

  const name = String(b.name || '').trim().slice(0, 100)
  const email = String(b.email || '').trim().slice(0, 150)
  const type = String(b.type || '').trim().slice(0, 60)
  const msg = String(b.msg || '').trim().slice(0, 4000)
  if (!name || !msg) return NextResponse.json({ ok: false, error: 'Please add your name and a short message.' }, { status: 400 })
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false, error: 'That email address looks invalid.' }, { status: 400 })

  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim()
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  if (recent.length >= 4) return NextResponse.json({ ok: false, error: 'Too many messages. Please try again later.' }, { status: 429 })
  hits.set(ip, [...recent, now])

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return NextResponse.json({ ok: false, error: 'Mail is not configured yet.' }, { status: 500 })

  try {
    const to = process.env.CONTACT_TO || user
    const t = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } })
    const info = await t.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to,
      replyTo: email || undefined,
      subject: `New project enquiry: ${type || 'General'} - ${name}`,
      text: `Name: ${name}\nEmail: ${email || '-'}\nProject: ${type || '-'}\n\n${msg}`,
      html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2 style="margin:0 0 12px">New enquiry from your portfolio</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email || '-')}<br><b>Project:</b> ${esc(type || '-')}</p><p style="white-space:pre-wrap;border-left:3px solid #ff4f1f;padding-left:12px">${esc(msg)}</p></div>`,
    })
    console.log('mail sent', { accepted: info.accepted, rejected: info.rejected, response: info.response })
    const mask = (x: string) => x.replace(/^(.{3}).*(@.*)$/, '$1***$2')
    return NextResponse.json({ ok: true, to: mask(to), from: mask(user), accepted: info.accepted.length, rejected: info.rejected.length })
  } catch (e) {
    console.error('mail error', e)
    return NextResponse.json({ ok: false, error: 'Could not send right now. Please use WhatsApp or email directly.' }, { status: 500 })
  }
}
