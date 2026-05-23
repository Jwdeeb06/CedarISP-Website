import { useState } from 'react'
import { Link } from 'react-router-dom'

const PLANS = [
  {
    tag: 'Solo', price: '$199', unit: 'one-time / machine',
    line: 'For a single shop or office. One Windows machine. All modules. Lifetime updates within v1.x.',
    cta: 'Buy Solo license',
    has: [true, true, true, true, true, false, false, false],
  },
  {
    tag: 'Shop', price: '$449', unit: 'one-time / up to 3 machines', popular: true,
    line: 'For multi-counter shops. Up to 3 activations. Priority email support. Same shared license server.',
    cta: 'Buy Shop license',
    has: [true, true, true, true, true, true, true, false],
  },
  {
    tag: 'Custom', price: 'Talk', unit: 'branding & extensions',
    line: "Custom branding, extra modules, training, or sub-reseller deals. We'll build a quote.",
    cta: 'Request a quote',
    has: [true, true, true, true, true, true, true, true],
  },
]

const PLAN_FEATURES = [
  'Machine activation', 'All 9 modules', 'Lifetime v1.x updates',
  '14-day refund', 'Map · POS · WhatsApp', 'Priority support',
  'Re-activation on hardware change', 'Custom branding & training',
]

const COMPARE = [
  ['Windows installations', '1', '3', 'Unlimited'],
  ['All 9 modules', '●', '●', '●'],
  ['Network map (Leaflet)', '●', '●', '●'],
  ['POS terminal & inventory', '●', '●', '●'],
  ['WhatsApp bulk blasts', '●', '●', '●'],
  ['Support response time', 'Best-effort', '~24h', 'Priority'],
  ['Lifetime v1.x updates', '●', '●', '●'],
  ['Custom branding', '—', '—', '●'],
  ['Training session', '—', '—', '●'],
  ['Reseller pricing', '—', '—', '●'],
]

const FAQ = [
  {
    q: 'What happens if the license server is down?',
    a: "Nothing breaks. After your first successful validation, Cedar ISP caches the license locally for 7 days. The app keeps running normally — it'll just try to revalidate quietly in the background on each launch.",
  },
  {
    q: 'Is there a monthly subscription?',
    a: 'No. You pay once for the license and keep running it. We do not charge per user, per subscriber, or per month. Lifetime updates within the v1.x series are included.',
  },
  {
    q: 'Can I move my license to a new machine?',
    a: 'Yes — the Shop plan and above allow seat re-activation on hardware change. Email us your current key and the machine identifier and we will reset it within 24 hours.',
  },
  {
    q: 'Does Cedar ISP work without internet?',
    a: 'Yes — entirely. The only internet requirement is the initial license check on first install, which then caches for 7 days. Everything else (database, maps, invoices, POS) runs locally.',
  },
  {
    q: 'What about my data — where does it live?',
    a: 'In a local SQLite database on your own machine, with daily automatic backups. Nothing is shipped to a cloud you do not control.',
  },
  {
    q: 'Can I try before I buy?',
    a: "Yes. Download a free evaluation copy and use it on your real data for 14 days. If it doesn't fit, we'll refund — or you keep using it past activation.",
  },
]

export default function Pricing() {
  const [open, setOpen] = useState(0)

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="reveal">
            <div className="eyebrow"><span>Pricing · one-time, honest</span></div>
            <h1>Pay once. <span className="sans accent">Run forever.</span></h1>
            <p className="deck">
              No monthly subscription. No per-user tax. One license per machine,
              validated once and cached so you never get locked out.
            </p>
          </div>
          <div className="meta">
            3 PLANS<br /><b>USD · ONE-TIME</b><br />14-DAY REFUND
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="price-grid reveal-stagger">
            {PLANS.map((p) => (
              <article className={`price-card${p.popular ? ' popular' : ''}`} key={p.tag}>
                {p.popular && <span className="badge">MOST PICKED</span>}
                <div className="price-tag">{p.tag}</div>
                <div className="price-amt">{p.price}</div>
                <div className="price-unit">{p.unit}</div>
                <p className="price-line">{p.line}</p>
                <Link to="/contact" className={`btn btn-lg ${p.popular ? 'btn-accent' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center' }}>
                  {p.cta}
                </Link>
                <ul className="price-feats">
                  {PLAN_FEATURES.map((f, i) => (
                    <li key={i} className={p.has[i] ? 'yes' : 'no'}>
                      <span className="mk">{p.has[i] ? '✓' : '—'}</span>{f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>Side by side</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                What changes <em className="accent">across plans.</em>
              </h2>
            </div>
            <div className="r"><span className="runner"><i /> COMPARE</span><br /><b>WHAT YOU GET</b></div>
          </div>

          <div className="compare-wrap reveal">
            <table className="compare">
              <thead>
                <tr><th>Feature</th><th>Solo</th><th>Shop</th><th>Custom</th></tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} className={j === 0 ? 'feat' : 'val'}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section showcase">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>Frequently asked</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                Honest <em className="accent">answers.</em>
              </h2>
            </div>
            <div className="r"><span className="runner"><i /> FAQ</span><br /><b>6 QUESTIONS</b></div>
          </div>

          <div className="faq reveal">
            {FAQ.map((f, i) => (
              <div className={`faq-item${open === i ? ' open' : ''}`} key={i}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className="faq-mk">{open === i ? '−' : '+'}</span>
                </button>
                <div className="faq-a"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="cta-inner reveal">
          <h2>Ready to<br /><span className="sans">try it?</span></h2>
          <p className="deck">
            Download a free evaluation copy. Use it on your data for 14 days. If it
            doesn't fit, we'll refund — or you keep using it past activation.
          </p>
          <div className="btns">
            <Link to="/download" className="btn btn-accent btn-lg">Download</Link>
            <Link to="/contact" className="btn btn-ghost btn-lg">Talk to us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
