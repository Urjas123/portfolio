import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">Urja Shah</Link>
        <button className="hamburger" onClick={()=>setOpen(!open)} aria-label="Menu">
          <span/><span/><span/>
        </button>
        <nav className={`links ${open ? 'open' : ''}`}>
          <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
          <NavLink to="/portfolio" onClick={()=>setOpen(false)}>Portfolio</NavLink>
          <NavLink to="/about" onClick={()=>setOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
