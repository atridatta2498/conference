import React, { useState, useEffect } from 'react';
import './Header.css';
import Loading from '../Loading/Loading';

const Header = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTransparent, setIsTransparent] = useState(currentPage === 'home');
  const [isLoading, setIsLoading] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('#navbar') && !event.target.closest('.mobile-nav-toggle')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  // Toggle body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [isMenuOpen]);

  useEffect(() => {
    setIsTransparent(currentPage === 'home');
  }, [currentPage]);

  const handleNavigation = (page) => {
    if (page === currentPage) {
      setIsMenuOpen(false);
      document.body.style.overflow = 'auto';
      return;
    }
    setIsLoading(true);
    setIsMenuOpen(false);
    document.body.style.overflow = 'auto';
    setTimeout(() => {
      onNavigate(page);
      setIsLoading(false);
    }, 2000);
  };

  const toggleMenu = (e) => {
    e.stopPropagation(); // prevent event bubbling
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  return (
    <>
      <header className={`header ${isTransparent ? 'header-transparent' : 'header-solid'}`}>
        <div className="mx-3 d-flex align-items-center justify-content-between mlr_1">
          {/* Logo */}
          <h1 className="logo me-auto me-lg-0">
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigation('home'); }}>
              <b>ICADISSE 2K25</b>
            </a>
          </h1>

          {/* Navigation */}
          <nav id="navbar" className="navbar order-last order-lg-0">
            <ul className={isMenuOpen ? 'show' : ''} onClick={(e) => e.stopPropagation()}>
              <li style={{ "--i": 1 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'home' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('home'); }}
                >
                  Home
                </a>
              </li>
              <li style={{ "--i": 1 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'aboutconference' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('aboutconference'); }}
                >
                  About
                </a>
              </li>
              <li style={{ "--i": 3 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'callforpapers' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('callforpapers'); }}
                >
                  Call for Papers
                </a>
              </li>
              <li style={{ "--i": 4 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'submissions' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('submissions'); }}
                >
                  Submissions
                </a>
              </li>
              <li style={{ "--i": 5 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'committees' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('committees'); }}
                >
                  Committees
                </a>
              </li>
              <li style={{ "--i": 6 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'publications' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('publications'); }}
                >
                  Publications
                </a>
              </li>
              <li style={{ "--i": 7 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'speakers' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('speakers'); }}
                >
                  Speakers
                </a>
              </li>
              <li style={{ "--i": 8 }}>
                <a
                  className={`nav-link scrollto ${currentPage === 'contact' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); handleNavigation('contact'); }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile Nav Toggle fixed on right */}
          <button 
            className={`mobile-nav-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          ></button>
        </div>
      </header>

      {isLoading && <Loading />}
    </>
  );
};

export default Header;
