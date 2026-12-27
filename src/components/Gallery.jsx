import { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";

const images = [
  { title: "Dental Treatment Room", file: "dental.png", alt: "Bright dental treatment room with a teal dental chair and plants" },
  { title: "Dental Treatment", file: "dental-treatment.jpg", alt: "Dentist providing treatment to a patient in a dental chair" },
  { title: "Reception & Waiting Area", file: "reception.jpg", alt: "Teal and white clinic reception with a comfortable seating area" },
  { title: "Dental Equipment", file: "dental-equipment.jpg", alt: "Close-up of dental instruments and treatment equipment" },
  { title: "Medical Professionals", file: "doctors-team.jpg", alt: "Three medical professionals standing together in a clinical setting" },
  { title: "Patient Consultation", file: "patient-consultant.jpg", alt: "Dentist explaining a dental X-ray to a seated patient" },
];

function GalleryPhoto({ title, file, alt, index }) {
  const [unavailable, setUnavailable] = useState(false);
  const cardRef = useRef(null);
  useEffect(() => {
    const card = cardRef.current;
    if (!card || !window.IntersectionObserver ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let animation;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animation = card.animate(
        [
          { opacity: 0, transform: "translateY(28px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 650, delay: (index % 3) * 90, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
      );
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(card);
    return () => { observer.disconnect(); animation?.cancel(); };
  }, [index]);
  return (
    <figure ref={cardRef}>
      <div className="gallery-image-frame">
      {unavailable ? (
        <div className="gallery-photo-pending" role="img" aria-label={`${title}: photo not yet available`}>
          <ImageIcon size={36} aria-hidden="true" />
          <span>Photo coming soon</span>
        </div>
      ) : (
        <img src={`/images/gallery/${file}`} alt={alt} loading="lazy" onError={() => setUnavailable(true)} />
      )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section section" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR GALLERY</span>
          <h2 id="gallery-title">A Glimpse of Care</h2>
          <p>Illustrative views of healthcare spaces, equipment and patient care.</p>
        </div>
        <div className="clinic-gallery-grid">
          {images.map((photo, index) => <GalleryPhoto key={photo.file} index={index} {...photo} />)}
        </div>
      </div>
    </section>
  );
}


