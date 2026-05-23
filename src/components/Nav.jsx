import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import icon from '/assets/icon_256.png'

const THEMES = ['cedar', 'midnight', 'warm']
const THEME_LABEL = { cedar: 'CEDAR', midnight: 'MIDNIGHT', warm: 'WARM' }

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('cedar')
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-mode', dark ? 'dark' : 'light')
  }, [theme, dark])

  const cycleTheme = () => {
    const i = THEMES.indexOf(theme)
    setTheme(THEMES[(i + 1) % THEMES.length])
  }

  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/features', label: 'Features' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/download', label: 'Download' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <Link to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
        <span className="icon"><img src={icon} alt="Cedar ISP icon" /></span>
        <span className="word">
          <b>Cedar ISP</b>
          <span>Desktop · v1.0</span>
        </span>
      </Link>

      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {l.label}
          </NavLink>
        ))}
      </div>

      <div className="nav-cta">
        <button
          className="theme-chip"
          onClick={cycleTheme}
          title="Cycle theme"
          aria-label="Cycle color theme"
        >
          <i style={{ background: 'var(--primary)' }} />
          {THEME_LABEL[theme]}
        </button>
        <button
          className="mode-chip"
          onClick={() => setDark((d) => !d)}
          title="Toggle dark mode"
          aria-label="Toggle dark mode"
        >
          {dark ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          )}
        </button>
        <Link to="/download" className="btn btn-primary btn-sm">Get Cedar ISP</Link>
        <button
          className="nav-burger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
