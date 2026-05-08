import './SocialProofBar.css'

const items = [
  'Available Now on Amazon',
  '✦',
  'Hardcover · 243 Pages',
  '✦',
  'Published May 2025',
  '✦',
  '"Power Makes Heroes and Other Idiots"',
  '✦',
  'The Road to Destruction',
  '✦',
  'What Happens When Democracy Falls From Within?',
  '✦',
  'The Hidden Oligarchs',
  '✦',
  'We Are People — We Deserve to Be Heard',
  '✦',
]

export default function SocialProofBar() {
  // Duplicate for seamless loop
  const doubled = [...items, ...items]

  return (
    <section id="proof-bar" className="proof-bar" aria-label="Social proof">
      <div className="proof-bar__track" aria-hidden="true">
        <div className="proof-bar__inner">
          {doubled.map((item, i) => (
            <span key={i} className="proof-bar__item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
