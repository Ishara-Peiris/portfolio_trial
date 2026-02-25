import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar-container">
      <div className="navbar">
        <div className="logo">
          <h3>Ishara<span>.</span></h3>
        </div>
        
        <nav className="nav-links">
          <a href="#about" className="nav-item">About</a>
          <a href="#projects" className="nav-item">Projects</a>
          <a href="#blog" className="nav-item">Blog</a>
          <a href="#contact" className="btn-contact">Contact Me</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;