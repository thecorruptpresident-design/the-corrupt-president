import { useEffect, useRef } from 'react'
import './BookDescription.css'

const AMAZON_URL = 'https://www.amazon.com/Corrupt-President-My-New-America/dp/B0FB5F623H/'

export default function BookDescription() {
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
    const targets = sectionRef.current?.querySelectorAll('.animate-on-scroll, .animate-from-left, .animate-from-right')
    targets?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="description" className="book-desc" ref={sectionRef} aria-labelledby="book-desc-heading">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="container">
        <div className="book-desc__grid">

          {/* Book visual */}
          <div className="book-desc__visual animate-from-left" aria-label="Book cover">
            <div className="book-desc__book-wrap">
              <div className="book-desc__book">
                <div className="book-desc__book-front book-desc__book-front--img">
                  <img
                    src="/portada-final.jpg"
                    alt="The Corrupt President — My New America book cover"
                    draggable="false"
                  />
                </div>
                <div className="book-desc__book-spine" aria-hidden="true">
                  <span>THE CORRUPT PRESIDENT</span>
                </div>
              </div>
              <div className="book-desc__glow" aria-hidden="true" />
            </div>
          </div>

          {/* Text */}
          <div className="book-desc__text">
            <p className="section-label animate-on-scroll">The Book</p>
            <h2 id="book-desc-heading" className="book-desc__heading animate-on-scroll animate-delay-1">
              A Book That Needed<br />To Be Written
            </h2>
            <div className="divider-gold animate-on-scroll animate-delay-2" />

            <p className="book-desc__para animate-on-scroll animate-delay-2">
              In a nation where democracy flirts with absurdity, the 47th President of the United
              States emerges as a grotesque yet mesmerizing figure. Born into privilege and steeped
              in an environment that cultivates contempt for authority, he is a chaotic fusion of
              narcissism and ignorance — convinced of his superiority over the law and accountability.
            </p>

            <p className="book-desc__para animate-on-scroll animate-delay-3">
              As tariffs surge to unprecedented levels — disguised as acts of patriotism — ordinary
              citizens find themselves on the brink of financial despair while his inner circle revels
              in newfound riches. Enter our protagonist: a disillusioned journalist, hell-bent on
              peeling back the layers of this tyrant's facade, ensnared in a perilous game of
              cat and mouse where each press conference feels more like performance art than
              authentic leadership.
            </p>

            <p className="book-desc__para animate-on-scroll animate-delay-4">
              In this gripping narrative where satire collides with stark reality, one question
              looms large: what happens when democracy is dismantled from within? Readers are left
              pondering whether redemption exists — or if laughter will be all that's left in its wake.
            </p>

            <blockquote className="book-desc__pullquote animate-on-scroll animate-delay-5">
              <p>"Power makes heroes and other idiots!"</p>
              <cite>— Rigoberto Vazquez Montes</cite>
            </blockquote>

            <div className="animate-on-scroll animate-delay-6">
              <a
                href={AMAZON_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                aria-label="Get The Corrupt President on Amazon"
              >
                Get Your Copy Now <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
