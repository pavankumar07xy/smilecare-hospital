import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  UserRound,
  BadgeCheck,
  Stethoscope,
  CheckCircle2
} from "lucide-react";
import { doctors } from "../data/doctors";

export default function DoctorProfile() {
  const { doctorId } = useParams();
  const doctor = doctors.find((d) => d.id === doctorId);

  if (!doctor) {
    return (
      <main className="not-found">
        <h1>Doctor Not Found</h1>
        <Link to="/doctors" className="btn btn-primary">
          View All Doctors
        </Link>
      </main>
    );
  }

  return (
    <main>
      <section className="profile-hero">
        <div className="container">
          <Link to="/doctors" className="back-link">
            <ArrowLeft size={17} /> All Doctors
          </Link>

          <div className="profile-grid">
            <div className="profile-photo">
              {doctor.image ? (
                <img src={doctor.image} style={{ objectPosition: doctor.imagePosition }} alt={`AI-generated portrait for the sample profile of ${doctor.name}`} />
              ) : (
                <UserRound size={155} strokeWidth={0.9} />
              )}
            </div>

            <div className="profile-content">
              <span className="eyebrow">{doctor.department}</span>
              <h1>{doctor.name}</h1>
              <h3>{doctor.qualification}</h3>
              <small>Sample profile · AI-generated portrait</small>
              <p>{doctor.description}</p>

              <div className="profile-facts">
                <span><BadgeCheck size={20} /> {doctor.experience}</span>
                <span><Stethoscope size={20} /> {doctor.department}</span>
              </div>

              <Link
                to={`/appointments?doctor=${doctor.id}`}
                className="btn btn-primary"
              >
                <CalendarDays size={18} />
                Request Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container profile-details">
          <div>
            <span className="eyebrow">AREAS OF CONSULTATION</span>
            <h2>Specialist Care</h2>
            <p>
              Consultation topics listed for this sample profile:
            </p>

            <div className="profile-interests">
              {doctor.interests.map((interest) => (
                <div key={interest}>
                  <CheckCircle2 size={20} />
                  {interest}
                </div>
              ))}
            </div>
          </div>

          <aside className="profile-booking">
            <h3>Schedule a Visit</h3>
            <p>
              Choose your preferred date and request an
              appointment with {doctor.name}.
            </p>
            <Link
              to={`/appointments?doctor=${doctor.id}`}
              className="btn btn-primary"
            >
              Request Appointment
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}

