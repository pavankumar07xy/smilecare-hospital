import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Stethoscope,
  HeartHandshake
} from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero hero-reference">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">
            MULTI-SPECIALTY CLINIC & HOSPITAL
          </span>

          <h1>
            Advanced Dental Care
            <br />
            with <span>Complete Medical Support.</span>
          </h1>

          <p>
            A trusted destination for Dentistry, ENT,
            General Surgery and General Medicine —
            compassionate healthcare under one roof.
          </p>

          <div className="hero-buttons">
            <a href="#appointment" className="btn btn-primary">
              <CalendarDays size={19} />
              Book Appointment
            </a>

            <a href="#departments" className="btn btn-outline">
              Our Departments
              <ArrowRight size={19} />
            </a>
          </div>

          <div className="hero-trust">
            <span><ShieldCheck size={20} /> Trusted Care</span>
            <span><Stethoscope size={20} /> Specialist Doctors</span>
            <span><HeartHandshake size={20} /> Patient First</span>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85"
            fetchPriority="high"
            decoding="async"
            alt="Dental treatment room with a dental chair and clinical equipment"
          />
          <div className="hero-image-label">
            <span className="label-dot" />
            Caring for every smile
          </div>
        </div>
      </div>
    </section>
  );
}




