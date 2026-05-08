import { useEffect, useRef } from 'react'
import './AboutAuthor.css'

const credentials = ['Attorney · 30+ Years', 'Author · May 2025', 'American Voice', 'Truth Teller']

export default function AboutAuthor() {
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
    <section id="author" className="author" ref={sectionRef} aria-labelledby="author-heading">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="author__bg-pattern" aria-hidden="true" />
      <div className="container">
        <div className="author__grid">

          {/* Photo placeholder */}
          <div className="author__photo-col animate-from-left">
            <div className="author__photo-wrap">
              <div className="author__photo" role="img" aria-label="Author Rigoberto Vazquez Montes">
                <img
                  src="/foto-rigo-recortada.jpg"
                  alt="Rigoberto Vazquez Montes — Author of The Corrupt President"
                  draggable="false"
                />
              </div>
              <div className="author__photo-ring" aria-hidden="true" />
              <div className="author__photo-glow" aria-hidden="true" />
            </div>
          </div>

          {/* Bio */}
          <div className="author__bio animate-from-right">
            <p className="section-label">The Author</p>
            <h2 id="author-heading" className="author__name">
              About Rigoberto<br />Vazquez Montes
            </h2>
            <div className="divider-gold" />

            <p className="author__para">
              I started life just like everyone else, trying to survive every day's struggles.
              What I learned is to work hard and with passion at everything you do — even if
              you fail, keep trying. I am humbled, and I try to always be helpful to others.
            </p>

            <p className="author__para">
              I studied law and have been in the field for over 30 years. I enjoy what I do.
              I'm not perfect, but then who is? One of my passions is writing — it has always
              been. I get right to the point; I don't beat around the bush. I am very direct,
              like it or not.
            </p>

            <p className="author__para">
              In <em>The Corrupt President: My New America</em>, I created a fictional journalist
              as my protagonist — because sometimes fiction is the only lens sharp enough
              to expose the truth. The story is set in a nation where democracy flirts with absurdity,
              where tariffs crush ordinary people and power answers to no one.
            </p>

            <p className="author__para">
              I wrote this for every American who has felt something is profoundly wrong
              and needed someone brave enough to say it out loud.
              <br /><br />
              <strong>"Power makes heroes and other idiots!"</strong>
            </p>

            <div className="author__credentials" role="list" aria-label="Author credentials">
              {credentials.map((cred) => (
                <span key={cred} className="author__cred-pill" role="listitem">
                  {cred}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
