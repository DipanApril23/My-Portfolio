import { useState, useEffect } from "react";
import { navLinks } from "../constants";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner relative flex justify-between items-center px-4 py-3">
        <a href="#hero" className="logo">
          Shubhadip | Mazumder
        </a>

        {/* Desktop Nav - now only visible on screens ≥ 1080px */}
        <nav className="desktop hidden lg:block">
          <ul className="flex gap-1">
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Contact Button - also hidden below 1080px */}
        <a href="#contact" className="contact-btn group hidden lg:block">
          <div className="inner">
            <span>Contact me</span>
          </div>
        </a>

        {/* Hamburger Button - visible below 1080px */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 relative z-50"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span
            className={`absolute w-6 h-0.5 bg-white transform transition duration-300 ease-in-out ${
              menuOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute w-6 h-0.5 bg-white transform transition duration-300 ease-in-out ${
              menuOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation - shown only below 1080px */}
       <div
        className={`lg:hidden fixed top-0 left-0 w-full bg-black overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-20 pb-6">
          <ul className="flex flex-col space-y-6">
            {navLinks.map(({ link, name }) => (
              <li key={name}>
                <a
                  href={link}
                  className="text-white text-lg block transition-colors hover:text-gray-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="text-white text-lg block transition-colors hover:text-gray-300"
                onClick={() => setMenuOpen(false)}
              >
                Contact me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
