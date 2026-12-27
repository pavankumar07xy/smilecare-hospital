import { Link, useLocation } from "react-router";
import { Home, Stethoscope, CalendarDays, Phone } from "lucide-react";

const items = [
  { label: "Home", to: "/", icon: Home },
  { label: "Doctors", to: "/doctors", icon: Stethoscope },
  { label: "Book", to: "/appointments", icon: CalendarDays },
  { label: "Contact", to: "/#contact", icon: Phone },
];

export default function MobileNavigation() {
  const { pathname, hash } = useLocation();
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      {items.map(({ label, to, icon: Icon }) => {
        const active = to === "/#contact" ? pathname === "/" && hash === "#contact"
          : to === "/" ? pathname === "/" && hash !== "#contact"
          : to === "/appointments" ? ["/appointments", "/appointment"].includes(pathname)
          : pathname.startsWith(to);
        return (
          <Link key={label} to={to} className={active ? "active" : undefined} aria-current={active ? "location" : undefined}>
            <Icon size={21} aria-hidden="true" /><span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
