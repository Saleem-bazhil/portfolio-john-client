import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="container">
            <div className="nav-wrapper">
                <div className="logo">AlphaDesignStudio</div>
                <ul className="nav-menu">
                    <li><a href="#home" className="nav-link">Home</a></li>
                    <li><a href="#about" className="nav-link">About</a></li>
                    <li><a href="#services" className="nav-link">Services</a></li>
                    <li><a href="#portfolio" className="nav-link">Portfolio</a></li>
                    <li><a href="#contact" className="nav-link">Contact</a></li>
                </ul>
                <div className="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar