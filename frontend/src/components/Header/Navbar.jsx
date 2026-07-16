
import React, { useState } from 'react'
import logo from '../../assets/images/Union.png'
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed z-50 w-full bg-[#0f1629] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between">

        {/* Logo */}
        <img src={logo} alt="Company Logo" className="h-8 w-auto object-contain" />

        {/* Nav Links - desktop me dikhega, mobile me chupaenge */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-10">
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">HOME</a></li>
           <li>
  <Link
    to="/services"
    className="text-white text-sm font-semibold tracking-widest hover:text-gray-300"
  >
    SERVICES
  </Link>
</li>
         
           <li>
  <Link
    to="/portfolio"
    className="text-white text-sm font-semibold tracking-widest hover:text-gray-300"
  >
    PORTFOLIO
  </Link>
</li>
          
  <li>
  <Link
    to="/tournament"
    className="text-white text-sm font-semibold tracking-widest hover:text-gray-300"
  >
    ABOUT US
  </Link>
</li>
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">CONTACT US</a></li>
        </ul>

        {/* Right side - search + hamburger */}
        <div className="flex items-center gap-3">
          {/* Search button */}
          <button className="w-9 h-9 flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
          </button>

          {/* Hamburger - sirf mobile me dikhega */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile menu - hamburger click hone pe khulega */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col bg-[#0f1629] px-6 pb-4 gap-4">
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">HOME</a></li>
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">SERVICES</a></li>
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">PORTFOLIO</a></li>
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">ABOUT US</a></li>
          <li><a href="#" className="text-white text-sm font-semibold tracking-widest hover:text-gray-300">CONTACT US</a></li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar