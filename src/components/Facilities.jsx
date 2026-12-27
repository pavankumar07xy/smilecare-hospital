import { useEffect, useRef } from "react";
import { Armchair, Stethoscope, HeartHandshake, CheckCircle2 } from "lucide-react";

const facilities = [
  {
    icon: Armchair,
    title: "Welcoming Spaces",
    image: "/images/welcoming-spaces.jpg",
    alt: "Welcoming clinic reception and waiting area",
    text: "A welcoming setting helps make every visit feel more comfortable. Our approach puts clear communication and a reassuring experience first, for patients and accompanying family members.",
    details: ["Patient and family comfort", "A calm, welcoming atmosphere", "Guidance for your visit"],
  },
  {
    icon: Stethoscope,
    title: "Consultation Rooms",
    image: "/images/consultation-rooms.jpg",
    alt: "Clinic consultation room and care environment",
    text: "Consultations offer time to discuss your concerns, understand possible care options and ask questions. Explore dental and medical specialties to find the right starting point for your visit.",
    details: ["Dental and medical consultations", "Individual care discussions", "Treatment planning and guidance"],
  },
  {
    icon: HeartHandshake,
    title: "Patient Support",
    image: "/images/patient-support.jpg",
    alt: "Patient support and consultation at the clinic",
    text: "From choosing a specialty to preparing for a consultation, patient support starts with listening. Share your appointment preferences and explore information that helps you take the next step with confidence.",
    details: ["Appointment enquiry guidance", "Help choosing a specialty", "Clear next steps for your visit"],
  },
];

export default function Facilities() {
  const sectionRef = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(sectionRef.current?.querySelectorAll(".facility-card") || []);
    const animations = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animations.push(entry.target.animate(
          [
            { opacity: 0, transform: "translateY(28px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 650, delay: cards.indexOf(entry.target) * 90, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        ));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    cards.forEach(card => observer.observe(card));
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); };
  }, []);

  return (
    <section ref={sectionRef} id="facilities" className="facilities-section section" aria-labelledby="facilities-title">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR FACILITIES</span>
          <h2 id="facilities-title">Comfort at Every Step</h2>
          <p>A preview of our care environment. Facility details will be confirmed before launch.</p>
        </div>
        <div className="facilities-grid">
          {facilities.map(({ icon: Icon, title, image, alt, text, details }) => (
            <article className="facility-card" key={title}>
              <div className="facility-image-frame"><img className="facility-photo" src={image} alt={alt} loading="lazy" /></div>
              <div className="facility-body">
                <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
                <ul className="facility-details">
                  {details.map(detail => <li key={detail}><CheckCircle2 size={17} aria-hidden="true" /><span>{detail}</span></li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

