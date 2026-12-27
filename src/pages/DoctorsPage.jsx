import { useState } from "react";
import { Link } from "react-router";
import {
  Search,
  UserRound,
  ArrowRight,
  CalendarDays
} from "lucide-react";
import { doctors, departmentNames } from "../data/doctors";

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const filtered = doctors.filter((doctor) => {
    const matchesName = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      doctor.department === department;

    return matchesName && matchesDepartment;
  });

  return (
    <main className="doctors-directory">
      <section className="directory-hero">
        <div className="container">
          <span className="eyebrow">OUR SPECIALISTS</span>
          <h1>Find the Right Doctor for You</h1>
          <p>
            Explore our specialist profiles and request
            a consultation with your preferred doctor. Sample profiles with AI-generated portraits.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="doctor-filter-bar">
            <label className="doctor-search">
              <Search size={19} />
              <input
                type="search"
                placeholder="Search doctors by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <select
              aria-label="Filter doctors by department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="All">All Departments</option>
              {departmentNames.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>

          <p className="directory-results">
            Showing {filtered.length} doctor profiles
          </p>

          <div className="directory-grid">
            {filtered.map((doctor) => (
              <article className="directory-card" key={doctor.id}>
                <div className="directory-photo">
                  {doctor.image ? (
                    <img src={doctor.image} style={{ objectPosition: doctor.imagePosition }} alt={`AI-generated portrait for the sample profile of ${doctor.name}`} />
                  ) : (
                    <UserRound size={90} strokeWidth={1} />
                  )}
                </div>

                <div className="directory-info">
                  <span className="doctor-role">
                    {doctor.department}
                  </span>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.qualification}</p>
                  <small>{doctor.experience}</small>

                  <div className="directory-actions">
                    <Link
                      className="btn btn-outline"
                      to={`/doctors/${doctor.id}`}
                    >
                      View Profile <ArrowRight size={16} />
                    </Link>

                    <Link
                      className="btn btn-primary"
                      to={`/appointments?doctor=${doctor.id}`}
                    >
                      <CalendarDays size={16} /> Book
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty-results">
              <Search size={32} />
              <h3>No matching doctors</h3>
              <p>Try another name or department.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setDepartment("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

