import { Link } from "react-router";
import { CalendarDays, Stethoscope, Building2, Images, ArrowUpRight } from "lucide-react";

const actions = [
  { label: "Book a visit", to: "/appointments", icon: CalendarDays },
  { label: "Find a doctor", to: "/doctors", icon: Stethoscope },
  { label: "Departments", to: "/#departments", icon: Building2 },
  { label: "Our spaces", to: "/#gallery", icon: Images },
];

export default function MobileHomeActions() {
  return (
    <section className="mobile-home-actions" aria-label="Quick actions">
      <div className="mobile-home-greeting"><span>How can we help you?</span><Link to="/appointments">Get care <ArrowUpRight size={15} /></Link></div>
      <div className="mobile-action-grid">
        {actions.map(({ label, to, icon: Icon }) => (
          <Link key={label} to={to}><span><Icon size={23} aria-hidden="true" /></span>{label}</Link>
        ))}
      </div>
    </section>
  );
}
