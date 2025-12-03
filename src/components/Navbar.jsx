import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to specific section
  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false); // close menu on mobile
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <span className="logo">Portfolio<span>.</span></span>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li onClick={() => goToSection("home")}><span>Home</span></li>
        <li onClick={() => goToSection("about")}><span>About Me</span></li>
        <li onClick={() => goToSection("skills")}><span>Skills</span></li>
        <li onClick={() => goToSection("projects")}><span>Projects</span></li>
        <li onClick={() => goToSection("contact")}><span>Contact Me</span></li>
      </ul>

      <div className="navbar-right">
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </div>

        <button className="btn" onClick={() => goToSection("contact")}>
          Hire Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
