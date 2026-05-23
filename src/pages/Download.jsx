import { Link } from 'react-router-dom'

const SPECS = [
  { l: 'SIZE', v: '~120 MB' },
  { l: 'VERSION', v: '1.0.0' },
  { l: 'OS', v: 'Win 10 / 11' },
  { l: 'SHA-256', v: 'on release' },
]

const REQS = [
  'Windows 10 or 11, 64-bit',
  '~250 MB free disk space',
  'Internet on first run to validate license',
  'Optional: printer for invoice / receipt printing',
]

const STEPS = [
  'Open Cedar ISP from the desktop shortcut. The license gate appears.',
  'Paste the license key from your activation email, then click Activate.',
  'Set ISP name, currency, payment methods and timezone (defaults to Asia/Beirut).',
  'Add your service plans and providers from the Services page.',
  'Import subscribers from Excel — or add them with the map picker.',
]

const RELEASES = [
  {
    v: 'v1.0.0',
    date: '22 MAY 2026 · STABLE',
    title: 'First public release',
    notes: [
      'Full POS module — terminal, items/stock, sales history, separate POS drawer',
      '5-tab ISP settings (info, billing, database, map, POS)',
      'Cedar ISP icon · frameless window chrome · redesigned login',
      'NSIS Windows installer with desktop & start-menu shortcuts',
    ],
  },
  {
    v: 'v0.9.3',
    date: '18 APR 2026 · RC',
    title: 'Drawer overhaul · wallet integration',
    notes: [
      'Unified ISP cash drawer with company-id tagging',
      'Wallet credit auto-creates drawer IN with company chain',
      'Actor & reason dropdown filters · separated sum vs row filters',
    ],
  },
  {
    v: 'v0.9.0',
    date: '07 MAR 2026 · BETA',
    title: 'License system & RBAC',
    notes: [
      'Cloudflare Worker license server with 7-day offline cache',
      '17 granular permissions per employee · page-level guards',
      'Full activity log with actor filter and day chips',
    ],
  },
  {
    v: 'v0.8.0',
    date: '12 FEB 2026 · ALPHA',
    title: 'Network map',
    notes: [
      'Leaflet + OpenStreetMap integration',
      'Color-coded markers, coverage rings and fiber boxes',
    ],
  },
]

const DOWNLOAD_LINK =
  'https://github.com/Jwdeeb06/CedarISP.exe/releases/latest/download/Setup.exe'

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </svg>
)

export default function Download() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="reveal">
            <div className="eyebrow">
              <span>Download · v1.0.0 · Windows</span>
            </div>

            <h1>
              Cedar ISP <span className="sans accent">for Windows.</span>
            </h1>

            <p className="deck">
              Windows 10 and 11, x64. ~120MB installer. Desktop & Start-menu
              shortcuts created on install.
            </p>

            <div className="hero-cta" style={{ marginTop: 32 }}>
              <a
                href={DOWNLOAD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-lg"
              >
                <DownloadIcon />
                <span>Download installer</span>
              </a>

              <a
                href={DOWNLOAD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-lg"
              >
                Get .zip portable
              </a>
            </div>
          </div>

          <div className="meta">
            {SPECS.map((s) => (
              <span key={s.l}>
                {s.l} <b>{s.v}</b>
                <br />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="dl-two reveal-stagger">
            <div className="dl-block">
              <div className="eyebrow">
                <span>System requirements</span>
              </div>

              <ul className="bullets" style={{ marginTop: 24 }}>
                {REQS.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="dl-block">
              <div className="eyebrow">
                <span>After install</span>
              </div>

              <ol className="dl-steps">
                {STEPS.map((s, i) => (
                  <li key={i}>
                    <span className="num">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section showcase">
        <div className="section-inner">
          <div className="section-hdr reveal">
            <div className="l">
              <div className="eyebrow">
                <span>Release notes</span>
              </div>

              <h2 className="h-section" style={{ marginTop: 24 }}>
                What's <em className="accent">new</em>.
              </h2>

              <p className="deck">
                Recent versions of Cedar ISP, in reverse chronological order.
              </p>
            </div>

            <div className="r">
              <span className="runner">
                <i /> v1.0 RELEASES
              </span>
              <br />
              <b>UPDATED · MAY 2026</b>
            </div>
          </div>

          <div className="releases reveal">
            {RELEASES.map((r) => (
              <div className="release" key={r.v}>
                <div className="release-side">
                  <div className="release-v">{r.v}</div>
                  <div className="release-date">{r.date}</div>
                </div>

                <div className="release-body">
                  <h4>{r.title}</h4>

                  <ul className="bullets">
                    {r.notes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="cta-inner reveal">
          <h2>
            Get
            <br />
            <span className="sans">running.</span>
          </h2>

          <p className="deck">
            Download the installer, drop in a license, and you're billing
            customers within the hour.
          </p>

          <div className="btns">
            <a
              href={DOWNLOAD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent btn-lg"
            >
              <DownloadIcon />
              <span>Download</span>
            </a>

            <Link to="/pricing" className="btn btn-ghost btn-lg">
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}