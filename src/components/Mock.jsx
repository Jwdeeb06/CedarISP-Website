// Real product screenshots, framed in browser/window chrome so they sit
// cleanly inside the showcase rows and hero panes.

const BASE = `${import.meta.env.BASE_URL}assets/screenshots`

// A framed screenshot: WebP with PNG fallback, shown inside window chrome.
// `fit` controls how the image fills its frame:
//   - "contain"  → whole screenshot visible (used for the big showcase art)
//   - "cover"    → fills + crops from the top-left (used for small hero panes)
export function Shot({ name, alt, tag, fit = 'contain', focus = 'top left' }) {
  return (
    <div className="ui-window shot">
      <div className="ui-bar">
        <span className="d red" /><span className="d yel" /><span className="d grn" />
        {tag && <span className="t">{tag}</span>}
      </div>
      <div className={`shot-body shot-${fit}`}>
        <picture>
          <source srcSet={`${BASE}/${name}.webp`} type="image/webp" />
          <img
            src={`${BASE}/${name}.png`}
            alt={alt}
            loading="lazy"
            style={{ objectPosition: focus }}
          />
        </picture>
      </div>
    </div>
  )
}

// Convenience wrappers per module (so pages read clearly)
export const ShotDashboard = (p) => <Shot name="dashboard" alt="Cedar ISP dashboard with KPI cards, paid vs unpaid donut and revenue by plan" {...p} />
export const ShotUsers = (p) => <Shot name="users" alt="Cedar ISP subscribers list with filters, status and per-row actions" {...p} />
export const ShotPos = (p) => <Shot name="pos-terminal" alt="Cedar ISP point-of-sale terminal with item grid and cart" {...p} />
export const ShotMap = (p) => <Shot name="network-map" alt="Cedar ISP network map with user markers, coverage rings and fiber boxes" {...p} />

// Back-compat: ArtPanel now just frames whatever children it's given.
export function ArtPanel({ children, tag }) {
  return (
    <div className="ui-window shot">
      <div className="ui-bar">
        <span className="d red" /><span className="d yel" /><span className="d grn" />
        {tag && <span className="t">{tag}</span>}
      </div>
      <div className="shot-body shot-contain">{children}</div>
    </div>
  )
}
