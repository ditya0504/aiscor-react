import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

import {
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../data.js';

import { useQuote } from '../context/QuoteContext.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const headerRef = useRef(null);
  const { openQuote } = useQuote();
  const location = useLocation();

  // Close menus on route/hash change and scroll to hash if present
  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.pathname, location.hash]);

  // Track scroll threshold without redundant state updates
  useEffect(() => {
    const onScroll = () => {
      const nextScrolled = window.scrollY > 10;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close dropdown or mobile menu on Escape or outside click
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setOpen(false);
      }
    };

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const toggleDropdown = (label) => {
    setOpenDropdown((current) => (current === label ? null : label));
  };

  const closeMenu = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
    >
      <div className="header-inner">

        {/* LOGO */}
        <Link
          to="/"
          className="brand"
          aria-label="AISCOR home"
          onClick={closeMenu}
        >
          <img
            src="/logo/aiscor-logo.webp"
            alt="AISCOR Software Development | Digital Marketing"
          />
        </Link>

        {/* NAVIGATION */}
        <nav
          className={`main-nav ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          {NAV_LINKS.map((item) => {
            const hasSubmenu = Boolean(item.submenu?.length);
            const isDropdownOpen = openDropdown === item.label;

            return (
              <div
                className={`nav-item ${hasSubmenu ? 'has-dropdown' : ''}`}
                key={item.label}
                onMouseEnter={() => {
                  if (canHover() && hasSubmenu) {
                    setOpenDropdown(item.label);
                  }
                }}
                onMouseLeave={() => {
                  if (canHover() && hasSubmenu) {
                    setOpenDropdown((current) =>
                      current === item.label ? null : current
                    );
                  }
                }}
              >
                {hasSubmenu ? (
                  <>
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-btn ${
                        isDropdownOpen ? 'active' : ''
                      }`}
                      aria-expanded={isDropdownOpen}
                      onClick={() => toggleDropdown(item.label)}
                    >
                      {item.label}

                      <ChevronDown
                        size={16}
                        className={`dropdown-arrow ${
                          isDropdownOpen ? 'rotate' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`dropdown-menu ${
                        isDropdownOpen ? 'show' : ''
                      }`}
                    >
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="dropdown-link"
                          onClick={closeMenu}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : item.to.includes('#') ? (
                  <Link
                    to={item.to}
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                )}
              </div>
            );
          })}

          {/* MOBILE CTA */}
          <div className="nav-cta-mobile">
            <a href={PHONE_HREF} className="btn btn-orange">
              <Phone size={16} />
              {PHONE_DISPLAY}
            </a>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                closeMenu();
                openQuote();
              }}
            >
              Get a Quote
            </button>
          </div>
        </nav>

        {/* DESKTOP BUTTONS */}
        <div className="header-cta">
          <a
            href={PHONE_HREF}
            className="btn btn-orange btn-phone"
          >
            {PHONE_DISPLAY}
          </a>

          <button
            type="button"
            className="btn btn-outline"
            onClick={openQuote}
          >
            Get a Quote
          </button>
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          className="hamburger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
}