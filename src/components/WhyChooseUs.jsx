import { useEffect, useRef, useState } from "react";

import { Heart, Target } from "lucide-react";

export default function WhyChooseUs() {
  const teamPhotoRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const photo = teamPhotoRef.current;
    if (!photo || !window.IntersectionObserver ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animation;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animation = photo.animate(
        [
          { opacity: 0, transform: "translateY(28px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
      observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(photo);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, []);

  return (
    <section id="about" className="about-section section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">ABOUT US</span>
          <h2 id="about-title">Compassionate Care. Modern Medicine. Healthier Lives.</h2>
        </div>
        <div className="about-intro-grid">
          <figure className="about-team-image" ref={teamPhotoRef}>
            <img
              src="/images/team.jpg"
              alt="Group of five doctors standing together in a bright hospital corridor"
              width={1040}
              height={840}
              decoding="async"
              loading="lazy"
            />
          </figure>
          <div className={`about-copy ${expanded ? "mobile-expanded" : ""}`} id="about-copy">
            <h3>Your Health, Our Commitment.</h3>
            <p>At <strong>SmileCare</strong>, we believe that exceptional healthcare begins with compassion, trust, and personalized attention. Our mission is to provide accessible, high-quality medical and dental care in a modern, comfortable, and patient-friendly environment.</p>
            <p>Bringing together <strong>Dentistry, ENT, General Surgery, and General Medicine</strong>, our multi-specialty hospital offers comprehensive healthcare services designed to support the well-being of individuals and families.</p>
            <p>From routine health checkups and preventive dental care to specialized consultations and surgical treatments, we focus on delivering thoughtful, patient-centered care at every step.</p>
            <p>We strive to combine modern medical technology, professional expertise, and a welcoming atmosphere to make every patient experience comfortable and reassuring.</p>
          </div>
        </div>
        <button className="mobile-about-more" type="button" aria-expanded={expanded} aria-controls="about-copy" onClick={() => setExpanded(value => !value)}>{expanded ? "Show less" : "Read more about us"}</button>
        <div className="about-values-grid">
          <article className="about-value">
            <Heart size={30} aria-hidden="true" />
            <h3>Our Mission</h3>
            <p>To deliver compassionate, reliable, and accessible healthcare through modern medical practices, personalized treatment, and a commitment to patient well-being.</p>
          </article>
          <article className="about-value">
            <Target size={30} aria-hidden="true" />
            <h3>Our Vision</h3>
            <p>To become a trusted healthcare destination where patients and families receive quality medical services with dignity, care, and confidence.</p>
          </article>
        </div>
      </div>
    </section>
  );
}



