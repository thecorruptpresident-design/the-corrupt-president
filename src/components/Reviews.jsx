import { useEffect, useRef } from 'react'
import './Reviews.css'

const AMAZON_URL = 'https://www.amazon.com/Corrupt-President-My-New-America/dp/B0FB5F623H/'

const stats = [
  { value: '243', label: 'Pages' },
  { value: 'Hardcover', label: 'Format' },
  { value: 'May 2025', label: 'Published' },
  { value: 'English', label: 'Language' },
]

export default function Reviews() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    const targets = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    targets?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="reviews" className="reviews" ref={sectionRef} aria-labelledby="reviews-heading">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="container">

        <div className="reviews__header">
          <p className="section-label animate-on-scroll">The Story Inside</p>
          <h2 id="reviews-heading" className="reviews__title animate-on-scroll animate-delay-1">
            What Awaits You
          </h2>
          <div className="divider-gold centered animate-on-scroll animate-delay-2" />
        </div>

        {/* Book stats */}
        <div className="reviews__stats animate-on-scroll animate-delay-2">
          {stats.map((s) => (
            <div key={s.label} className="reviews__stat">
              <span className="reviews__stat-value">{s.value}</span>
              <span className="reviews__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Excerpt */}
        <blockquote className="reviews__excerpt animate-on-scroll animate-delay-3">
          <div className="reviews__excerpt-mark" aria-hidden="true">"</div>
          <p>
            As shadows deepen over Washington D.C., our protagonist — a disillusioned journalist
            hell-bent on peeling back the layers of this tyrant's facade — becomes ensnared in a
            perilous game of cat and mouse. With her life hanging by a thread, she must navigate
            intricate webs of deception spun by those desperate to cling to power. One question
            looms large: <em>what happens when democracy is dismantled from within?</em>
          </p>
          <cite>— From <em>The Corrupt President: My New America</em></cite>
        </blockquote>

        {/* First review CTA */}
        <div className="reviews__cta animate-on-scroll animate-delay-4">
          <p className="reviews__cta-text">Be the first to leave a review on Amazon</p>
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews__cta-link"
            aria-label="Leave a review on Amazon"
          >
            Write a Review <span aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  )
}
