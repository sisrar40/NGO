"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Better active logic (supports nested routes)
  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-container">
        <Link href="/" className="logo" onClick={closeMenu}>
          <span className="logo-text">HUNAR SIKHO</span>
          <span className="logo-subtext">FOUNDATION</span>
        </Link>

        {/* Desktop */}
        <div className="nav-links desktop-only">
          <Link href="/" className={isActive("/") ? "active" : ""}>Home</Link>
          <Link href="/about" className={isActive("/about") ? "active" : ""}>About</Link>
          <Link href="/campaigns" className={isActive("/campaigns") ? "active" : ""}>Campaigns</Link>
          <Link href="/gallery" className={isActive("/gallery") ? "active" : ""}>Gallery</Link>
          <Link href="/contact" className={isActive("/contact") ? "active" : ""}>Contact</Link>

          <Link
            href="https://truehopefoundation.in/"
            className="btn btn-primary nav-cta"
            target="_blank"
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <div className="drawer-links">
          <Link href="/" className={isActive("/") ? "active" : ""} onClick={closeMenu}>Home</Link>
          <Link href="/about" className={isActive("/about") ? "active" : ""} onClick={closeMenu}>About</Link>
          <Link href="/campaigns" className={isActive("/campaigns") ? "active" : ""} onClick={closeMenu}>Campaigns</Link>
          <Link href="/gallery" className={isActive("/gallery") ? "active" : ""} onClick={closeMenu}>Gallery</Link>
          <Link href="/contact" className={isActive("/contact") ? "active" : ""} onClick={closeMenu}>Contact</Link>

          <Link
            href="https://truehopefoundation.in/"
            className="btn btn-primary nav-cta"
            onClick={closeMenu}
            target="_blank"
          >
            Donate Now
          </Link>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.4s ease;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
          padding: 1rem 0;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          text-decoration: none;
          display: flex;
          flex-direction: column;
        }

        .logo-text {
          font-weight: 900;
          font-size: 1.4rem;
          color: var(--primary);
        }

        .logo-subtext {
          font-size: 0.65rem;
          letter-spacing: 0.2em;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        /* ✅ FIX: remove underline + prevent layout shift */
        .nav-links a {
          text-decoration: none;
          color: var(--slate-700);
          font-weight: 600;
          position: relative;
          padding: 6px 0;
        }

        /* Hover */
        .nav-links a:hover {
          color: var(--primary);
        }

        /* ✅ Active without height jump */
        .nav-links a.active {
          color: var(--primary);
        }

        /* Smooth underline (no layout shift) */
        .nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0%;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-links a.active::after {
          width: 100%;
          
        }

        .nav-cta {
          padding: 0.6rem 1.2rem !important;
        }

        /* Mobile */
        .menu-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
        }

        .menu-toggle span {
          width: 25px;
          height: 3px;
          background: var(--primary);
        }

        .mobile-drawer {
          position: fixed;
          inset: 0;
          background: white;
          transform: translateX(100%);
          transition: 0.4s;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        .drawer-links {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .drawer-links a {
          font-size: 1.5rem;
          text-decoration: none;
        }

        @media (max-width: 1024px) {
          .desktop-only {
            display: none;
          }
          .menu-toggle {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;