import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  HeartPulse, CalendarDays, Menu,
  X, ChevronDown, Phone
} from "lucide-react";

const specialties = [
  { name: "Dentistry", slug: "dentistry" },
  { name: "ENT", slug: "ent" },
  { name: "General Surgery", slug: "general-surgery" },
  { name: "General Medicine", slug: "general-medicine" },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [departmentsOpen, setDepartmentsOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setDepartmentsOpen(false);
  };

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") closeMenu(); }}>
      <div className="container header-main">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <HeartPulse size={30} />
          </span>
          <span>
            <strong>Smile<span>Care</span></strong>
            <small>Dental Clinic & Hospital</small>
          </span>
        </Link>

        <div className="header-specialties" aria-label="Medical specialties">
          {specialties.map((item) => (
            <Link key={item.slug} to={`/departments/${item.slug}`} onClick={closeMenu}>
              {item.name}
            </Link>
          ))}
        </div>
        <div className="header-actions">
          <Link to="/#contact" className="header-contact" onClick={closeMenu}>
            <Phone size={16} /> Contact Us
          </Link>
          <Link to="/appointments" className="nav-book" onClick={closeMenu}>
            <CalendarDays size={18} /> Book Appointment
          </Link>

        </div>
      </div>
      <nav className="container navbar" aria-label="Main navigation">
        <div id="site-navigation" className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/#home" className={location.pathname === "/" && (!location.hash || location.hash === "#home") ? "active" : undefined} onClick={closeMenu}>Home</Link>
          <Link to="/#about" className={location.pathname === "/" && location.hash === "#about" ? "active" : undefined} onClick={closeMenu}>About Us</Link>

          <div className="nav-dropdown">
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => setDepartmentsOpen(!departmentsOpen)}
              aria-expanded={departmentsOpen}
            >
              Departments <ChevronDown size={15} />
            </button>

            {departmentsOpen && (
              <div className="dropdown-menu">
                {specialties.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/departments/${item.slug}`}
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>


          <Link to="/doctors" className={location.pathname.startsWith("/doctors") ? "active" : undefined} onClick={closeMenu}>Doctors</Link>
          <Link to="/#treatments" className={location.pathname === "/" && location.hash === "#treatments" ? "active" : undefined} onClick={closeMenu}>Treatments</Link>
          <Link to="/#facilities" className={location.pathname === "/" && location.hash === "#facilities" ? "active" : undefined} onClick={closeMenu}>Facilities</Link>
          <Link to="/#gallery" className={location.pathname === "/" && location.hash === "#gallery" ? "active" : undefined} onClick={closeMenu}>Gallery</Link>
          <Link to="/#reviews" className={location.pathname === "/" && location.hash === "#reviews" ? "active" : undefined} onClick={closeMenu}>Reviews</Link>
          <Link to="/#contact" className={location.pathname === "/" && location.hash === "#contact" ? "active" : undefined} onClick={closeMenu}>Contact</Link>


        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-controls="site-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}




