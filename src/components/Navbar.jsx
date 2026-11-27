import { useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar({ name, monogram, navigation, ui, theme, onThemeToggle }) {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)

        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav aria-label={ui.navigationLabel} className="navbar page-width">
        <a aria-label={`${monogram} ${name}`} className="brand" href="#home" onClick={closeMenu}>
          <span aria-hidden="true" className="brand-mark">{monogram}</span>
          <span className="brand-name">{name}</span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuToggleRef}
          type="button"
        >
          <span />
          <span />
        </button>

        <div
          className={`nav-panel${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          <ul className="nav-links">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  aria-current={activeSection === id ? 'location' : undefined}
                  className={activeSection === id ? 'active' : ''}
                  href={`#${id}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle labels={ui} theme={theme} onToggle={onThemeToggle} />
        </div>
      </nav>
    </header>
  )
}
