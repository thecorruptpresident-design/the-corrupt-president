import { useState, useEffect, useRef } from 'react'
import './Navbar.css'

const AMAZON_URL = 'https://www.amazon.com/Corrupt-President-My-New-America/dp/B0FB5F623H/'

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 60)
      setHidden(currentY > lastScrollY.current && currentY > 120)
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${hidden ? 'navbar--hidden' : ''}`} role="banner">
      <nav className="navbar__inner container" aria-label="Main navigation">
        <button
          className="navbar__brand"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <span className="navbar__brand-text">THE CORRUPT PRESIDENT</span>
        </button>

        {/* Desktop nav */}
        <ul className="navbar__links" role="list">
          <li><button onClick={() => scrollTo('exposes')}>The Book</button></li>
          <li><button onClick={() => scrollTo('description')}>Inside</button></li>
          <li><button onClick={() => scrollTo('author')}>Author</button></li>
          <li><button onClick={() => scrollTo('reviews')}>Reviews</button></li>
        </ul>

        <a
          href={AMAZON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__cta btn-primary"
          aria-label="Get the book on Amazon"
        >
          Get on Amazon <span aria-hidden="true">→</span>
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <ul role="list">
          <li><button onClick={() => scrollTo('exposes')}>The Book</button></li>
          <li><button onClick={() => scrollTo('description')}>Inside</button></li>
          <li><button onClick={() => scrollTo('author')}>Author</button></li>
          <li><button onClick={() => scrollTo('reviews')}>Reviews</button></li>
          <li>
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              onClick={() => setMenuOpen(false)}
            >
              Get on Amazon →
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
