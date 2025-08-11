import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-inner">
        <span>© {new Date().getFullYear()} Urja Shah</span>
        <nav className="foot-links">
          contact:+91 6354149707
        </nav>
      </div>
    </footer>
  )
}
