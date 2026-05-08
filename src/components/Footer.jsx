import './Footer.css'

const AMAZON_URL = 'https://www.amazon.com/Corrupt-President-My-New-America/dp/B0FB5F623H/'
const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="footer__top-line" aria-hidden="true" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__title">THE CORRUPT PRESIDENT</p>
          <p className="footer__subtitle">MY NEW AMERICA</p>
          <p className="footer__author">by Rigoberto Vazquez Montes</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__amazon-link"
            aria-label="Buy The Corrupt President on Amazon"
          >
            Buy on Amazon <span aria-hidden="true">→</span>
          </a>
          <p className="footer__isbn">ISBN: 9798285288169</p>
        </nav>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copy">
          © {YEAR} Rigoberto Vazquez Montes. All rights reserved.
        </p>
        <p className="footer__genre">Political Non-Fiction</p>
      </div>
    </footer>
  )
}
