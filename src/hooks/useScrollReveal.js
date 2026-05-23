import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Re-usable scroll reveal: watches all .reveal / .reveal-stagger nodes
// and adds the `.in` class when they enter the viewport. Re-runs on route change.
export default function useScrollReveal() {
  const location = useLocation()

  useEffect(() => {
    // scroll to top on route change
    window.scrollTo(0, 0)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = document.querySelectorAll('.reveal, .reveal-stagger')

    if (reduce) {
      nodes.forEach((n) => n.classList.add('in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [location.pathname])
}
