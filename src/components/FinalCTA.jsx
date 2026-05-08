import { useEffect, useRef } from 'react'
import './FinalCTA.css'

const AMAZON_URL = 'https://www.amazon.com/Corrupt-President-My-New-America/dp/B0FB5F623H/'

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.08 }
    )
    const targets = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    targets?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w, h, particles = []

    const resize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = ['rgba(201,168,76,', 'rgba(139,0,0,', 'rgba(232,201,109,']

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * 1000,
        y: Math.random() * 1000,
        size: Math.random() * 1.8 + 0.4,
        speedY: -(Math.random() * 0.5 + 0.15),
        speedX: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.1,
        life: Math.floor(Math.random() * 600),
        maxLife: Math.random() * 400 + 300,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        p.life++
        if (p.y < -10 || p.life > p.maxLife) {
          p.x = Math.random() * w
          p.y = h + 10
          p.life = 0
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color + p.opacity + ')'
        ctx.fill()
      })
      animRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <section className="final-cta" ref={sectionRef} aria-labelledby="cta-heading">
      <canvas ref={canvasRef} className="final-cta__canvas" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="final-cta__bg" aria-hidden="true" />

      <div className="container final-cta__content">
        <p className="section-label animate-on-scroll">The Moment of Truth</p>

        <h2 id="cta-heading" className="final-cta__headline animate-on-scroll animate-delay-1">
          <span className="final-cta__line1">ARE YOU READY</span>
          <span className="final-cta__line2">FOR THE TRUTH?</span>
        </h2>

        <div className="divider-gold centered animate-on-scroll animate-delay-2" />

        <p className="final-cta__sub animate-on-scroll animate-delay-3">
          Where satire collides with stark reality — and one question looms large
          over Washington D.C.: <em>what happens when democracy is dismantled from within?</em>
        </p>

        <div className="animate-on-scroll animate-delay-4">
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary final-cta__btn"
            aria-label="Get your copy of The Corrupt President on Amazon now"
          >
            Get Your Copy on Amazon Now <span aria-hidden="true">→</span>
          </a>
        </div>

        <p className="final-cta__meta animate-on-scroll animate-delay-5" aria-label="Five star rating, available now, ships worldwide">
          <span className="final-cta__stars" aria-hidden="true">⭐⭐⭐⭐⭐</span>
          &nbsp; Available now — Ships worldwide
        </p>

        <div className="final-cta__isbn animate-on-scroll animate-delay-6">
          Hardcover · 243 Pages · ISBN: 979-8285288169
        </div>
      </div>
    </section>
  )
}
