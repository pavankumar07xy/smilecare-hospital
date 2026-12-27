import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Stethoscope
} from "lucide-react";

export default function DepartmentLayout({ department }) {
  return (
    <main className="department-page">
      <section className="department-hero">
        <div className="container department-hero-grid">
          <div className="department-hero-content">
            <Link to="/" className="back-link">
              <ArrowLeft size={17} /> Back to Home
            </Link>

            <span className="eyebrow">SPECIALIZED HEALTHCARE</span>
            <h1>{department.tagline}</h1>
            <p>{department.description}</p>

            <div className="hero-buttons">
              <Link
                to={`/appointments?department=${encodeURIComponent(department.name)}`}
                className="btn btn-primary"
              >
                <CalendarDays size={18} />
                Book Consultation
              </Link>

              <a href="#services" className="btn btn-outline">
                Explore Services <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="department-hero-photo">
            <img
              src={department.preferredImage || department.image}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = department.image;
              }}
              alt={`${department.name} healthcare`}
            />
          </div>
        </div>
      </section>

      <section className="department-intro section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{department.name.toUpperCase()}</span>
            <h2>{department.subtitle}</h2>
            <p>{department.description}</p>
          </div>

          <div className="department-benefits">
            {department.benefits.map((benefit) => (
              <div className="department-benefit" key={benefit}>
                <CheckCircle2 size={21} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="department-services section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">CARE & CONSULTATIONS</span>
            <h2>Our {department.name} Services</h2>
            <p>Explore the consultation and treatment categories.</p>
          </div>

          <div className="service-grid">
            {department.services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="service-symbol">
                  <Stethoscope size={25} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <Link
                  to={`/appointments?department=${encodeURIComponent(department.name)}`}
                >
                  Request Consultation <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="department-care section">
        <div className="container">
          <div className="department-care-panel">
            <span className="eyebrow">OUR APPROACH</span>
            <h2>Care Designed Around You</h2>

            <div className="department-care-grid">
              <div>
                <HeartHandshake size={30} />
                <h3>Personalized Attention</h3>
                <p>Consultations focused on individual needs.</p>
              </div>
              <div>
                <ShieldCheck size={30} />
                <h3>Informed Decisions</h3>
                <p>Clear discussions about possible care options.</p>
              </div>
              <div>
                <Stethoscope size={30} />
                <h3>Coordinated Healthcare</h3>
                <p>Access to information across our specialties.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="department-final-cta">
        <div className="container final-cta-content">
          <div>
            <span>READY TO GET STARTED?</span>
            <h2>Request Your {department.name} Consultation</h2>
            <p>Our team can help you with your appointment enquiry.</p>
          </div>
          <Link
            to={`/appointments?department=${encodeURIComponent(department.name)}`}
            className="btn final-cta-button"
          >
            <CalendarDays size={18} /> Book Appointment
          </Link>
        </div>
      </section>
    </main>
  );
}

