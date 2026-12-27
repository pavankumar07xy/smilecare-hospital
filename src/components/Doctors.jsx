import { Link } from "react-router";
import { UserRound, ArrowRight } from "lucide-react";
import { doctors } from "../data/doctors";

export default function Doctors() {
  return (
    <section id="doctors" className="doctors-section section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR MEDICAL TEAM</span>
          <h2>Meet Our Specialists</h2>
          <p>
            Explore our sample doctor profiles across
            four medical departments. Portraits are AI-generated illustrations.
          </p>
        </div>

        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <article className="doctor-card" key={doctor.id}>
              <div className="doctor-photo">
                {doctor.image ? (
                  <img src={doctor.image} style={{ objectPosition: doctor.imagePosition }} alt={`AI-generated portrait for the sample profile of ${doctor.name}`} loading="lazy" />
                ) : <UserRound size={75} strokeWidth={1} />}
              </div>

              <div className="doctor-info">
                <span className="doctor-role">{doctor.department}</span>
                <h3>{doctor.name}</h3>
                <p>{doctor.qualification}</p>

                <Link to={`/doctors/${doctor.id}`}>
                  View Profile <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="all-doctors-link">
          <Link to="/doctors" className="btn btn-outline">
            View All Doctors <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

