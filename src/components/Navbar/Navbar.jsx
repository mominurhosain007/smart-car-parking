import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaChevronDown,
  FaUser,
  FaArrowRight,
  FaHeadset,
  FaBars,
  FaTimes,
  FaSearch,
  FaCog,
  FaThLarge,
  FaFileAlt,
  FaPhoneAlt,
  FaHome,
  FaLeaf,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import parkNowLogo from "../../assets/park-now-logo.png";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="smart-navbar">

      {/* =========================================
          MOBILE TOP INFORMATION BAR
      ========================================= */}

      


      {/* =========================================
          MAIN NAVBAR
      ========================================= */}

      <div className="navbar-wrapper">

        <div className="navbar-container">

          {/* ================= LOGO ================= */}

          <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <img
              src={parkNowLogo}
              alt="ParkNow"
            />
          </Link>


          {/* ================= DESKTOP NAVIGATION ================= */}

          <div className="logo-divider"></div>

          <nav className="navbar-links">

            <Link
              to="/"
              className="nav-link active"
            >
              Home
            </Link>

            <a
              href="#parking"
              className="nav-link"
            >
              Find Parking
            </a>

            <a
              href="#how-it-works"
              className="nav-link"
            >
              How It Works
            </a>

            <a
              href="#features"
              className="nav-link"
            >
              Features
            </a>

            <a
              href="#about"
              className="nav-link"
            >
              About
            </a>

            <a
              href="#contact"
              className="nav-link"
            >
              Contact
            </a>

          </nav>


          <div className="nav-divider"></div>


          {/* ================= DESKTOP LOCATION ================= */}

          <button
            type="button"
            className="location-selector"
          >
            <FaMapMarkerAlt />

            <span>India</span>

            <FaChevronDown className="location-arrow" />
          </button>


          {/* ================= DESKTOP LOGIN ================= */}

          <Link
            to="/login"
            className="login-button"
          >
            <FaUser />

            <span>Login</span>
          </Link>


          {/* ================= DESKTOP GET STARTED ================= */}

          <Link
            to="/register"
            className="get-started-button"
          >
            <span>Get Started</span>

            <FaArrowRight />
          </Link>


          {/* =========================================
              MOBILE RIGHT CONTROLS
          ========================================= */}

          <div className="mobile-nav-actions">

            {/* Mobile Location */}

            <button
              type="button"
              className="mobile-location"
            >
              <FaMapMarkerAlt />

              <span>India</span>

              <FaChevronDown />
            </button>


            {/* Hamburger */}

            <button
              type="button"
              className={`mobile-menu-button ${
                menuOpen ? "active" : ""
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>

          </div>

        </div>

      </div>


      {/* =========================================
          MOBILE MENU OVERLAY
      ========================================= */}

      <div
        className={`mobile-menu-overlay ${
          menuOpen ? "show" : ""
        }`}
        onClick={closeMenu}
      ></div>


      {/* =========================================
          MOBILE SIDE MENU
      ========================================= */}

      <aside
        className={`mobile-menu-panel ${
          menuOpen ? "open" : ""
        }`}
      >

        {/* Menu Header */}

        <div className="mobile-menu-header">

          <Link
            to="/"
            className="mobile-menu-logo"
            onClick={closeMenu}
          >
            <img
              src={parkNowLogo}
              alt="ParkNow"
            />
          </Link>

          <button
            type="button"
            className="mobile-close-button"
            onClick={closeMenu}
          >
            <FaTimes />
          </button>

        </div>


        <div className="mobile-menu-line"></div>


        {/* ================= MENU LINKS ================= */}

        <nav className="mobile-menu-links">

          <Link
            to="/"
            className="mobile-menu-link active"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaHome />
            </span>

            <span>Home</span>
          </Link>


          <a
            href="#parking"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaSearch />
            </span>

            <span>Find Parking</span>
          </a>


          <a
            href="#how-it-works"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaCog />
            </span>

            <span>How It Works</span>
          </a>


          <a
            href="#features"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaThLarge />
            </span>

            <span>Features</span>
          </a>


          <a
            href="#about"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaFileAlt />
            </span>

            <span>About</span>
          </a>


          <a
            href="#contact"
            className="mobile-menu-link"
            onClick={closeMenu}
          >
            <span className="mobile-menu-icon">
              <FaPhoneAlt />
            </span>

            <span>Contact</span>
          </a>

        </nav>


        <div className="mobile-menu-line"></div>


        {/* ================= MOBILE INFO ================= */}

        <div className="mobile-menu-info">

          <div className="mobile-info-row">

            <FaMapMarkerAlt />

            <span>India</span>

            <FaChevronDown className="info-arrow" />

          </div>


          <div className="mobile-info-row">

            <FaHeadset />

            <span>24/7 Support</span>

          </div>


          <div className="mobile-info-row">

            <FaLeaf />

            <span>Park Smarter. Live Better.</span>

          </div>

        </div>


        {/* ================= MOBILE ACTIONS ================= */}

        <div className="mobile-menu-actions">

          <Link
            to="/login"
            className="mobile-login-button"
            onClick={closeMenu}
          >
            <FaUser />

            <span>Login</span>
          </Link>


          <Link
            to="/register"
            className="mobile-get-started"
            onClick={closeMenu}
          >
            <span>Get Started</span>

            <FaArrowRight />
          </Link>

        </div>

      </aside>

    </header>
  );
}

export default Navbar;