import { useState } from 'react'
import { Link } from 'react-router-dom'

import logo from '../assets/gracious-logo.png'

import './Navbar.css'


function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)


  const closeMenu = () => {
    setMenuOpen(false)
  }


  return (
    <header className="navbar">

      <div className="container navbar-container">

        <Link
          to="/"
          className="navbar-brand"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="Gracious SHG Logo"
          />

          <span>
            Gracious SHG
          </span>
        </Link>


        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>


        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>

          <Link
            to="/"
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={closeMenu}
          >
            About
          </Link>

          <Link
            to="/savings"
            onClick={closeMenu}
          >
            Savings
          </Link>

          <Link
            to="/loans"
            onClick={closeMenu}
          >
            Loans
          </Link>

          <Link
            to="/membership"
            onClick={closeMenu}
          >
            Membership
          </Link>

          <Link
            to="/downloads"
            onClick={closeMenu}
          >
            Downloads
          </Link>

          <Link
            to="/contact"
            onClick={closeMenu}
          >
            Contact
          </Link>

        </nav>


        <Link
          to="/login"
          className="navbar-login"
          onClick={closeMenu}
        >
          Member Login
        </Link>

      </div>

    </header>
  )
}


export default Navbar