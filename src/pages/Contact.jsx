import { useState } from 'react'

const CHANNELS = [
  {
    t: 'Email', v: 'Jawaddeeb08@gmail.com', href: 'mailto:Jawaddeeb08@gmail.com',
    icon: <><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
  },
  {
    t: 'WhatsApp', v: '+961 81 801312', href: 'https://wa.me/96181801312',
    icon: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6A8.4 8.4 0 0 1 12 .5h.1a8.4 8.4 0 0 1 3.8.9l2.9-1z" />,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', org: '', msg: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const send = () => {
    const body = `Name: ${form.name}%0AEmail: ${form.email}%0AOrg: ${form.org}%0A%0A${encodeURIComponent(form.msg)}`
    window.location.href = `mailto:sales@cedar-isp.example?subject=${encodeURIComponent('Cedar ISP enquiry — ' + (form.org || form.name))}&body=${body}`
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="reveal">
            <div className="eyebrow"><span>Contact · we read everything</span></div>
            <h1>Got a question? <span className="sans accent">Let's talk.</span></h1>
            <p className="deck">
              Pre-sales, partnership, custom branding, bug reports — anything. Pick
              the channel that matches you.
            </p>
          </div>
          <div className="meta">
            4 CHANNELS<br /><b>BEIRUT · LIVE</b><br />MON–SAT · 09:00–19:00
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="contact-grid">
            <div className="channels reveal-stagger">
              {CHANNELS.map((c) => (
                <a className="channel" href={c.href} key={c.t}>
                  <div className="ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg>
                  </div>
                  <div className="ch-text">
                    <b>{c.t}</b>
                    <span>{c.v}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-form reveal">
              <div className="eyebrow"><span>Or send a message</span></div>
              <div className="form-rows">
                <label>
                  <span>Your name</span>
                  <input value={form.name} onChange={set('name')} placeholder="Jawad Deeb" />
                </label>
                <label>
                  <span>Email address</span>
                  <input value={form.email} onChange={set('email')} placeholder="Jawaddeeb08@gmail.com" type="email" />
                </label>
                <label>
                  <span>Shop / organization</span>
                  <input value={form.org} onChange={set('org')} placeholder="Cedar Net Co." />
                </label>
                <label>
                  <span>What do you need?</span>
                  <textarea value={form.msg} onChange={set('msg')} rows={5} placeholder="Tell us about your setup…" />
                </label>
                <button className="btn btn-accent btn-lg" onClick={send} style={{ justifyContent: 'center' }}>
                  Send message
                </button>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section showcase">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>About the build</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                A senior project, <em className="accent">built like a product.</em>
              </h2>
              <p className="deck">
                Cedar ISP started as a final-year capstone — and ended up as a
                complete, shippable Windows desktop app. It runs in the wild on real
                shop floors today, not just in a portfolio.
              </p>
            </div>
          </div>

          <div className="about-stats reveal-stagger">
            <div className="about-stat"><div className="v">2026</div><div className="l">Built in</div></div>
            <div className="about-stat"><div className="v">LIU</div><div className="l">University · Beirut</div></div>
            <div className="about-stat"><div className="v">~28k</div><div className="l">Lines of code</div></div>
            <div className="about-stat"><div className="v">9</div><div className="l">Modules shipped</div></div>
          </div>
        </div>
      </section>
    </>
  )
}
