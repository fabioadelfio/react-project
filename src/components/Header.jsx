import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`netflix-header ${isScrolled ? 'scrolled' : ''}`}>
      <nav
        className={`navbar navbar-expand-md navbar-dark ${
          isScrolled ? 'bg-dark' : 'bg-transparent'
        } px-3`}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Link to="/" className="navbar-brand netflix-logo text-danger">
            CINEMAX
          </Link>

          {/* Menu links (solo desktop/tablet) */}
          <div className="d-none d-md-flex flex-grow-1 justify-content-center">
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <Link to="/" className="nav-link text-white">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/films" className="nav-link text-white">
                  Film
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/genres" className="nav-link text-white">
                  Generi
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/actors" className="nav-link text-white">
                  Attori
                </Link>
              </li>
            </ul>
          </div>

          {/* SearchBar + Hamburger */}
          <div className="d-flex align-items-center gap-3">
            {/* SearchBar solo su tablet/desktop */}
            <div className="d-none d-md-block">
              <SearchBar />
            </div>

            {/* Bottone hamburger solo mobile */}
            <button
              className="navbar-toggler border-0 d-md-none"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay menu mobile */}
      {menuOpen && (
        <div className="mobile-menu-overlay">
          <button
            className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
            onClick={() => setMenuOpen(false)}
          ></button>
          <ul className="list-unstyled text-center mt-5">
            <li className="mb-3">
              <Link
                to="/"
                className="fs-4 text-white text-decoration-none"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li className="mb-3">
              <Link
                to="/films"
                className="fs-4 text-white text-decoration-none"
                onClick={() => setMenuOpen(false)}
              >
                Film
              </Link>
            </li>
            <li className="mb-3">
              <Link
                to="/genres"
                className="fs-4 text-white text-decoration-none"
                onClick={() => setMenuOpen(false)}
              >
                Generi
              </Link>
            </li>
            <li className="mb-3">
              <Link
                to="/actors"
                className="fs-4 text-white text-decoration-none"
                onClick={() => setMenuOpen(false)}
              >
                Attori
              </Link>
            </li>
          </ul>
          <div className="mt-4">
            <SearchBar />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
