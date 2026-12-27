import { ArrowUpRight } from "lucide-react";

const treatments = [
  {
    name: "General Dentistry",
    image: "/images/treatments/general-dentistry.png",
    description: "Routine checkups, preventive care and treatment.",
  },
  {
    name: "Teeth Whitening",
    image: "/images/treatments/teeth-whitening.png",
    description: "Professional options for a brighter smile.",
  },
  {
    name: "Dental Implants",
    image: "/images/treatments/dental-implants.png",
    description: "Personalized tooth replacement consultation.",
  },
  {
    name: "Orthodontic Care",
    image: "/images/treatments/orthodontic-care.png",
    description: "Alignment consultations and smile correction.",
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="treatments-section section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR DENTAL SERVICES</span>
          <h2>Care for Every Smile</h2>
          <p>
            Explore our dental treatment categories and
            request a consultation with our team. Images are AI-generated illustrations.
          </p>
        </div>

        <div className="treatment-grid">
          {treatments.map((item) => (
            <article className="treatment-card" key={item.name}>
              <img src={item.image} alt={`AI-generated illustration of ${item.name}`} loading="lazy" />
              <div className="treatment-body">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a href="#appointment">
                  Enquire Now <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

