import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-wrap">
        <div className="hero-bg" aria-hidden="true"></div>
        <div className="hero-fade" aria-hidden="true"></div>

        <div className="hero-content">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1>Urja Shah</h1>
              <p>
                Computer Engineering student building smart, scalable & impactful tech —
                full-stack apps (React/Express), data & BI (Excel, Python, SQL), and AI-powered features.
              </p>
              <div className="cta-row">
                <Link className="btn" to="/portfolio">View Work</Link>
                <Link className="btn ghost" to="/contact">Get in Touch</Link>
              </div>
              <div className="social">
                <a href="https://www.linkedin.com/in/urja-shah20" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://github.com/Urjas123" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>

            <div className="hero-portrait">
              <img src="/Profile1.jpeg" alt="Urja Shah" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
