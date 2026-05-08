import { useEffect, useRef } from 'react'
import './BookExposes.css'

const cards = [
  {
    icon: '🎭',
    title: 'The Clown President Emerges',
    body: 'In a nation where democracy flirts with absurdity, the 47th President reshapes America with the swagger of a reality show host and the instincts of an oligarch. The costume of leadership reveals what lies beneath.',
    delay: 1,
  },
  {
    icon: '💸',
    title: 'Economic Warfare Unleashed',
    body: 'Tariffs wielded as weapons. Markets shaken overnight. Ordinary Americans paying the price for ego-driven policy. A forensic account of how economic power became a tool of personal enrichment and political punishment.',
    delay: 2,
  },
  {
    icon: '🔍',
    title: 'The Hidden Oligarchs',
    body: 'Behind every executive order, a billionaire\'s fingerprint. The shadow network of wealth that pulls strings from boardrooms and private jets — and the journalist who risked her life to document their names.',
    delay: 3,
  },
  {
    icon: '✊',
    title: 'We Are People',
    body: '"We are people, and we deserve to be heard." One witness account of an America that still fights back — a declaration of resistance written from inside a system engineered to silence dissent.',
    delay: 4,
  },
]

export default function BookExposes() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )

    const targets = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    targets?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="exposes" className="exposes" ref={sectionRef} aria-labelledby="exposes-heading">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="container">
        <div className="exposes__header">
          <p className="section-label animate-on-scroll">What You'll Discover</p>
          <h2 id="exposes-heading" className="exposes__title animate-on-scroll animate-delay-1">
            What This Book Exposes
          </h2>
          <div className="divider-gold centered animate-on-scroll animate-delay-2" />
          <p className="exposes__intro animate-on-scroll animate-delay-2">
            Every chapter is a revelation. Every page, a reckoning.
          </p>
        </div>

        <div className="exposes__grid" role="list">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`exposes__card animate-on-scroll animate-delay-${card.delay}`}
              role="listitem"
            >
              <div className="exposes__card-icon" aria-hidden="true">
                {card.icon}
              </div>
              <h3 className="exposes__card-title">{card.title}</h3>
              <p className="exposes__card-body">{card.body}</p>
              <div className="exposes__card-glow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
