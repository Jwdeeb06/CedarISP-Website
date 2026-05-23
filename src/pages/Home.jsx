import { Link } from 'react-router-dom'
import icon from '/assets/icon_256.png'
import { Shot } from '../components/Mock.jsx'

const MODULES = [
  { n: '01', t: 'Subscribers', d: 'Searchable list, company filter, map picker, Excel import/export, soft-delete & restore.', icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></> },
  { n: '02', t: 'Invoices', d: 'Monthly auto-generation, manual invoices, wallet auto-pay, landscape A4 print, overdue rollup.', icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="15" y2="17" /></> },
  { n: '03', t: 'Payments', d: 'Read-only ledger, gradient pay dialog, unpay reverts to drawer, payment methods from settings.', icon: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 12h.01M18 12h.01" /></> },
  { n: '04', t: 'Cash Drawer', d: 'Unified IN/OUT log with company tag, actor & reason filters, KPI separated from row filters.', icon: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a4 4 0 0 1 8 0v2" /><path d="M3 13h18" /></> },
  { n: '05', t: 'POS Terminal', d: 'Touch-friendly grid, category filter, cart, walk-in mode, printable receipt — wired to its own drawer.', icon: <><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="6" y1="21" x2="18" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /><circle cx="8" cy="10" r="1.5" /><circle cx="12" cy="10" r="1.5" /><circle cx="16" cy="10" r="1.5" /></> },
  { n: '06', t: 'Items & Stock', d: 'Catalog with categories, stock adjustments, smart archive for items with sale history.', icon: <><path d="M20 7 12 3 4 7v10l8 4 8-4V7z" /><path d="m4 7 8 4 8-4" /><path d="M12 11v10" /></> },
  { n: '07', t: 'Network Map', d: 'Leaflet + OpenStreetMap, color-coded user markers, station coverage rings, fiber boxes, distance tool.', icon: <><path d="M9 20l-5 1V7l5-1" /><path d="M9 6V20" /><path d="m15 22 5-1V8l-5 1" /><path d="M15 6V22" /><circle cx="12" cy="11" r="2.4" /></> },
  { n: '08', t: 'WhatsApp Blast', d: 'Server-paginated user list, template variables, live preview, with/without-phone toggles.', icon: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></> },
  { n: '09', t: 'Employees & RBAC', d: '17 granular permissions per employee, page-level guards, full activity log with actor filter.', icon: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></> },
]

const TICKER = [
  'ELECTRON 40', 'REACT 18 + MUI v7', 'SQLITE via BETTER-SQLITE3',
  'LEAFLET + OPENSTREETMAP', 'CLOUDFLARE WORKER LICENSE',
  'NSIS WINDOWS INSTALLER', 'ASIA/BEIRUT TIMEZONE', 'BEIRUT BUILT',
]

const SHOW = [
  {
    n: '01', cap: '01 · Dashboard', d: 'KPI cards, paid/unpaid donut, revenue by plan.',
    tag: 'CAP-01', art: <Shot name="dashboard" alt="Cedar ISP dashboard" tag="DASHBOARD" />,
    bullets: [
      'Six KPI cards · paid, unpaid, total, overdue, active, expiring',
      'Paid vs Unpaid donut · revenue by service plan bar chart',
      'Top unpaid table and 7-day expiring soon list',
      'Revenue hidden for non-admin employees',
    ],
  },
  {
    n: '02', cap: '02 · Network map', d: 'Leaflet markers, coverage rings, fiber boxes.', flip: true,
    tag: 'CAP-02', art: <Shot name="network-map" alt="Cedar ISP network map" tag="NETWORK MAP" />,
    bullets: [
      'OpenStreetMap base · color-coded user markers by status',
      'Station markers with coverage radius rings',
      'Fiber box markers · status & service filters',
      'Distance measurement tool · location picker reused for user create',
    ],
  },
  {
    n: '03', cap: '03 · POS terminal', d: 'Item grid, cart, printable receipts.',
    tag: 'CAP-03', art: <Shot name="pos-terminal" alt="Cedar ISP POS terminal" tag="POS TERMINAL" />,
    bullets: [
      'Touch-friendly item grid with category filter',
      'Customer name field with "walk-in customer" default',
      'Payment methods loaded from ISP settings (shared with billing)',
      'Receipt dialog with print · automatic drawer IN entry per sale',
    ],
  },
]

const STATS = [
  { v: '17', l: 'granular permissions' },
  { v: '100%', l: 'offline-first, local DB' },
  { v: '35', l: 'POS IPC handlers' },
  { v: '7d', l: 'license cache fallback' },
]

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>
)

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />
        <span className="hero-watermark" aria-hidden="true">Cedar</span>
        <span className="crosshair" style={{ top: 96, left: 36 }} />
        <span className="crosshair" style={{ top: 96, right: 36 }} />

        <div className="hero-inner">
          <div className="hero-l reveal">
            <div className="eyebrow"><span>Cedar ISP · v1.0 · Windows desktop</span></div>
            <h1>
              <span className="l1">Run your whole</span>
              <span className="l2">ISP</span>
              <span className="l3">from one window.</span>
            </h1>
            <p className="hero-deck">
              Subscribers, invoices, payments, cash drawer, POS, network map,
              WhatsApp blasts — a single offline desktop app, built for shop
              floors with patchy internet.
            </p>
            <div className="hero-cta">
              <Link to="/download" className="btn btn-accent btn-lg">
                <DownloadIcon /><span>Download for Windows</span>
              </Link>
              <Link to="/contact" className="btn btn-ghost btn-lg">Contact sales</Link>
            </div>

            <div className="hero-stats">
              {STATS.map((s) => (
                <div className="s" key={s.l}>
                  <div className="v"><b>{s.v}</b></div>
                  <div className="l">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-r reveal">
            <div className="hero-icon"><img src={icon} alt="" /></div>
            <div className="hero-icon-tag"><b>v1.0.0</b>WINDOWS DESKTOP</div>

            <div className="hero-pane p1">
              <span className="tag">DASHBOARD</span>
              <picture>
                <source srcSet={`${import.meta.env.BASE_URL}assets/screenshots/dashboard.webp`} type="image/webp" />
                <img className="pane-shot" src={`${import.meta.env.BASE_URL}assets/screenshots/dashboard.png`} alt="Dashboard" loading="lazy" style={{ objectPosition: 'left top' }} />
              </picture>
            </div>
            <div className="hero-pane p2">
              <span className="tag">USERS</span>
              <picture>
                <source srcSet={`${import.meta.env.BASE_URL}assets/screenshots/users.webp`} type="image/webp" />
                <img className="pane-shot" src={`${import.meta.env.BASE_URL}assets/screenshots/users.png`} alt="Users" loading="lazy" style={{ objectPosition: 'right top' }} />
              </picture>
            </div>
            <div className="hero-pane p3">
              <span className="tag">POS</span>
              <picture>
                <source srcSet={`${import.meta.env.BASE_URL}assets/screenshots/pos-terminal.webp`} type="image/webp" />
                <img className="pane-shot" src={`${import.meta.env.BASE_URL}assets/screenshots/pos-terminal.png`} alt="POS terminal" loading="lazy" style={{ objectPosition: 'right top' }} />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-strip" aria-hidden="true">
        <div className="ticker">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}><i />{t.split(' ').map((w, j) =>
              /^[A-Z0-9+]+$/.test(w) && w.length > 2 ? <b key={j}>{w} </b> : w + ' '
            )}</span>
          ))}
        </div>
      </div>

      {/* MODULES */}
      <section className="section">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>The modules</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                Every workflow your <span className="sans accent">shop</span>{' '}
                <em>actually needs.</em>
              </h2>
              <p className="deck">
                Nine modules that talk to each other. Issue an invoice → drawer
                updates. Refund a POS sale → stock returns. Add a node → it lands
                on the map.
              </p>
            </div>
            <div className="r">
              <span className="runner"><i /> 09 · MODULES</span><br />
              <b>FULL SUITE</b>
            </div>
          </div>

          <div className="mod-grid reveal-stagger">
            {MODULES.map((m) => (
              <article className="mod-card" key={m.n}>
                <span className="corner">{m.n}</span>
                <div className="ico">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{m.icon}</svg>
                </div>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="section showcase">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>The product</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                Built for the way <span className="sans accent">shops</span>{' '}
                <em>actually run.</em>
              </h2>
              <p className="deck">
                Native Windows app. Local SQLite. Beirut-time everywhere. License
                checked online but cached for 7 days so you never get locked out
                at midnight.
              </p>
            </div>
            <div className="r">
              <span className="runner"><i /> 03 · CAPTURES</span><br />
              <b>LIVE MODULE PREVIEWS</b>
            </div>
          </div>

          <div className="show-rows">
            {SHOW.map((row) => (
              <div className={`show-row reveal${row.flip ? ' flip' : ''}`} key={row.n}>
                <div className="show-text">
                  <div className="n">{row.n}</div>
                  <h3><span>{row.cap}</span></h3>
                  <p>{row.d}</p>
                  <ul className="bullets">
                    {row.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
                <div className="show-art">
                  {row.art}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow"><span>How it works</span></div>
              <h2 className="h-section" style={{ marginTop: 24 }}>
                Install. License. <em className="accent">Run.</em>
              </h2>
              <p className="deck">
                No cloud sign-up dance. No subscription wall. One installer, one
                license key, and you're running off your own machine.
              </p>
            </div>
            <div className="r">
              <span className="runner"><i /> 03 · STEPS</span><br />
              <b>~10 MINUTES</b>
            </div>
          </div>

          <div className="how-grid reveal-stagger">
            <div className="how-step">
              <div className="num">01</div>
              <h4>Download installer</h4>
              <p>Grab the NSIS Windows installer (~120MB). Desktop & Start-menu shortcuts created automatically.</p>
            </div>
            <div className="how-step">
              <div className="num">02</div>
              <h4>Activate license</h4>
              <p>Enter your ISP license key once. Validated against our Cloudflare worker, then cached for 7 days offline.</p>
            </div>
            <div className="how-step">
              <div className="num">03</div>
              <h4>Run your ISP</h4>
              <p>Local SQLite, daily auto-backups, full UI in &lt;2s startup. Works without internet after first activation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PITCH */}
      <section className="pitch reveal">
        <div className="pitch-inner">
          <q>
            A senior project built like a product. Cedar ISP collapses what most
            small ISPs do across three or four tools — billing, POS, map,
            WhatsApp — into a single keyboard-friendly desktop app.
          </q>
          <div className="by"><i /><span>Senior Capstone · Lebanese International University · 2026</span></div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-strip">
        <div className="cta-inner reveal">
          <h2>
            Stop juggling<br />
            <span className="sans">five tabs.</span>
          </h2>
          <p className="deck">
            Cedar ISP runs on the machine you already own. Download the installer,
            drop in a license, and you're billing customers within the hour.
          </p>
          <div className="btns">
            <Link to="/download" className="btn btn-accent btn-lg">
              <DownloadIcon /><span>Download</span>
            </Link>
            <Link to="/contact" className="btn btn-ghost btn-lg">Talk to us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
