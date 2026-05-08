import { useEffect, useRef } from 'react'
import './Hero.css'

const AMAZON_URL = 'https://www.amazon.com/Corrupt-President-My-New-America/dp/B0FB5F623H/'

export default function Hero() {
  const canvasRef = useRef(null)
  const animFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width, height

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const goldColors = [
      'rgba(201,168,76,',
      'rgba(232,201,109,',
      'rgba(160,120,48,',
      'rgba(255,215,90,',
    ]

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * width
        this.y = height + Math.random() * 100
        this.size = Math.random() * 2.5 + 0.5
        this.speedY = -(Math.random() * 0.6 + 0.2)
        this.speedX = (Math.random() - 0.5) * 0.4
        this.color = goldColors[Math.floor(Math.random() * goldColors.length)]
        this.opacity = 0
        this.targetOpacity = Math.random() * 0.6 + 0.1
        this.life = 0
        this.maxLife = Math.random() * 500 + 300
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.life++
        if (this.life < 60) {
          this.opacity = (this.life / 60) * this.targetOpacity
        } else if (this.life > this.maxLife - 60) {
          this.opacity = ((this.maxLife - this.life) / 60) * this.targetOpacity
        } else {
          this.opacity = this.targetOpacity
        }
        if (this.life >= this.maxLife || this.y < -20) this.reset()
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color + this.opacity + ')'
        ctx.fill()
      }
    }

    const particles = []
    const count = Math.min(100, Math.floor((width * height) / 14000))
    for (let i = 0; i < count; i++) {
      const p = new Particle()
      p.y = Math.random() * height
      p.life = Math.floor(Math.random() * p.maxLife)
      particles.push(p)
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach(p => { p.update(); p.draw() })
      animFrameRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  const scrollDown = () => {
    document.getElementById('proof-bar')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" aria-label="Hero section">
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

      {/* Background */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-gradient" />
        <div className="hero__rays-wrap">
          <div className="hero__rays" />
        </div>
        <div className="hero__glow" />
      </div>

      <div className="hero__content container">

        {/* Left: Book */}
        <div className="hero__book-wrap animate-hero-book" aria-label="3D book — The Corrupt President">
          <div className="hero__book-scene">
            <div className="hero__book-3d">
              <div className="hero__spine">
                <span>THE CORRUPTED PRESIDENT</span>
              </div>
              <div className="hero__cover">
                <img
                  src="/book-cover.jpeg"
                  alt="The Corrupt President — My New America book cover"
                  draggable="false"
                />
              </div>
              <div className="hero__pages" aria-hidden="true" />
            </div>
            <div className="hero__book-shadow" aria-hidden="true" />
          </div>
        </div>

        {/* Right: Text */}
        <div className="hero__text">
          <p className="hero__eyebrow animate-hero-1">A Political Novel</p>

          <h1 className="hero__headline">
            <span className="hero__title-1 animate-hero-2">THE CORRUPTED<br />PRESIDENT</span>
            <span className="hero__title-2 animate-hero-3">My New America</span>
          </h1>

          <div className="hero__divider animate-hero-4" aria-hidden="true" />

          <p className="hero__tagline animate-hero-4">The Road to Destruction</p>

          <p className="hero__author animate-hero-5">
            Author &nbsp;<em>Rigoberto Vazquez Montes</em>
          </p>

          <div className="hero__actions animate-hero-6">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__cta"
              aria-label="Order The Corrupt President on Amazon"
            >
              <span>Available Now on Amazon</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          <div className="hero__badges animate-hero-6" aria-label="Book details">
            <div className="hero__badge">
              <span className="hero__badge-num">243</span>
              <span className="hero__badge-text">Pages</span>
            </div>
            <div className="hero__badge-sep" aria-hidden="true" />
            <div className="hero__badge">
              <span className="hero__badge-stars">Hardcover</span>
              <span className="hero__badge-text">May 2025</span>
            </div>
            <div className="hero__badge-sep" aria-hidden="true" />
            <div className="hero__badge">
              <span className="hero__badge-stars">★★★★★</span>
              <span className="hero__badge-text">On Amazon</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="hero__scroll-indicator" onClick={scrollDown} aria-label="Scroll down">
        <div className="hero__scroll-line" aria-hidden="true" />
      </button>
    </section>
  )
}
