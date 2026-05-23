import { Link } from 'react-router-dom'
import { Shot } from '../components/Mock.jsx'

const GALLERY = [
  { name: 'dashboard', tag: 'DASHBOARD', label: 'Dashboard', d: 'KPI cards, paid vs unpaid donut, revenue by service plan and expiring-soon alerts.' },
  { name: 'users', tag: 'SUBSCRIBERS', label: 'Subscribers', d: '237 subscribers with search, service, address and status filters plus Excel import/export.' },
  { name: 'network-map', tag: 'NETWORK MAP', label: 'Network map', d: 'Leaflet + satellite tiles, user markers, station coverage rings, fiber boxes and a distance tool.' },
  { name: 'pos-terminal', tag: 'POS TERMINAL', label: 'POS terminal', d: 'Item grid, live cart, discounts, payment method and one-tap charge.' },
]

const GROUPS = [
  {
    n: '01', title: 'Auth', sans: '& License', tag: 'SECURITY',
    items: [
      'Cloudflare Worker license server with one-time online check',
      '7-day offline cache — never locked out mid-shift',
      'Frameless window chrome with redesigned login gate',
      'Per-machine activation tied to a hardware identifier',
    ],
  },
  {
    n: '02', title: 'Subscribers', sans: '& Users', tag: 'CRM',
    items: [
      'Searchable, paginated subscriber list with company filter',
      'Map picker for precise location on create / edit',
      'Excel import & export for bulk onboarding',
      'Soft-delete with restore — nothing is lost by accident',
    ],
  },
  {
    n: '03', title: 'Invoices', sans: '& Payments', tag: 'BILLING',
    items: [
      'Monthly auto-generation plus manual one-off invoices',
      'Wallet credit auto-pay against outstanding balances',
      'Landscape A4 print layout for clean paper records',
      'Read-only payment ledger with overdue rollups',
    ],
  },
  {
    n: '04', title: 'Finance', sans: '& Cash Drawer', tag: 'MONEY',
    items: [
      'Unified IN / OUT log tagged by company',
      'Actor & reason dropdown filters',
      'KPI totals separated from row-level filters',
      'Unpay reverts the entry straight back to the drawer',
    ],
  },
  {
    n: '05', title: 'Point', sans: 'of Sale', tag: 'POS',
    items: [
      'Touch-friendly item grid with category filter',
      'Walk-in customer default with optional name capture',
      'Payment methods shared with the billing module',
      'Printable receipt + automatic drawer IN per sale',
    ],
  },
  {
    n: '06', title: 'Network', sans: '& Map', tag: 'GEO',
    items: [
      'Leaflet + OpenStreetMap base layer',
      'Color-coded user markers by account status',
      'Station coverage radius rings and fiber-box markers',
      'Distance measurement tool, reused location picker',
    ],
  },
  {
    n: '07', title: 'Comms', sans: '& Messaging', tag: 'WHATSAPP',
    items: [
      'Server-paginated recipient list',
      'Template variables with live message preview',
      'With / without-phone toggles',
      'Bulk blasts in a couple of clicks',
    ],
  },
  {
    n: '08', title: 'System', sans: '& Admin', tag: 'RBAC',
    items: [
      '17 granular permissions per employee',
      'Page-level route guards',
      'Full activity log with actor filter and day chips',
      '5-tab ISP settings: info, billing, database, map, POS',
    ],
  },
]

export default function Features() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="reveal">
            <div className="eyebrow"><span>Features · the full suite</span></div>
            <h1>Everything in <span className="accent">one</span> <span className="sans">window.</span></h1>
            <p className="deck">
              Nine modules, eight capability groups, one keyboard-friendly desktop
              app. Here's the complete breakdown of what ships in v1.0.
            </p>
          </div>
          <div className="meta">
            8 GROUPS<br /><b>9 MODULES</b><br />WIN 10 / 11
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="feat-grid reveal-stagger">
            {GROUPS.map((g) => (
              <article className="feat-card" key={g.n}>
                <div className="feat-card-head">
                  <span className="n">{g.n}</span>
                  <span className="feat-tag">{g.tag}</span>
                </div>
                <h2>
                  <em>{g.title}</em> <span className="sans">{g.sans}</span>
                </h2>
                <ul className="bullets">
                  {g.items.map((it, i) => <li key={i}>{it}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section showcase">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>See it in action</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                Real screens, <em className="accent">real data.</em>
              </h2>
              <p className="deck">
                Four of the nine modules, captured from the running v1.0 desktop
                app — not mockups.
              </p>
            </div>
            <div className="r"><span className="runner"><i /> 04 · CAPTURES</span><br /><b>LIVE BUILD</b></div>
          </div>

          <div className="gallery reveal-stagger">
            {GALLERY.map((g) => (
              <figure className="gallery-item" key={g.name}>
                <Shot name={g.name} alt={`Cedar ISP ${g.label}`} tag={g.tag} />
                <figcaption>
                  <b>{g.label}</b>
                  <span>{g.d}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="cta-inner reveal">
          <h2>Stop juggling<br /><span className="sans">five tabs.</span></h2>
          <p className="deck">
            One install, one license, your whole ISP. See it in action on your own
            data with a 14-day evaluation.
          </p>
          <div className="btns">
            <Link to="/download" className="btn btn-accent btn-lg">Download</Link>
            <Link to="/pricing" className="btn btn-ghost btn-lg">See pricing</Link>
          </div>
        </div>
      </section>
    </>
  )
}
