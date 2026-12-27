import { Link } from "react-router";
import { departments as departmentDetails } from "../data/departments";
import {
  Ear,
  Stethoscope,
  Activity,
  ArrowUpRight,
  Smile
} from "lucide-react";

const departments = [
  {
    name: "Dentistry",
    slug: "dentistry",
    icon: Smile,
    description:
      "Complete dental care, preventive treatments and healthy smiles.",
    color: "mint",
  },
  {
    name: "ENT",
    slug: "ent",
    icon: Ear,
    description:
      "Specialist care for ear, nose and throat concerns.",
    color: "ice",
  },
  {
    name: "General Surgery",
    slug: "general-surgery",
    icon: Activity,
    description:
      "Surgical consultation and patient-focused care.",
    color: "mint",
  },
  {
    name: "General Medicine",
    slug: "general-medicine",
    icon: Stethoscope,
    description:
      "General consultations and ongoing medical care.",
    color: "ice",
  },
];

export default function Departments() {
  return (
    <section id="departments" className="departments section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR DEPARTMENTS</span>
          <h2>Comprehensive Care for You & Your Family</h2>
          <p>Explore our four medical specialties.</p>
        </div>

        <div className="department-grid">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <Link
                to={`/departments/${department.slug}`}
                className={`department-card ${department.color}`}
                key={department.slug}
              >
                <img
                  className="department-card-image"
                  src={departmentDetails[department.slug].image}
                  alt={`${department.name} facilities and care`}
                  loading="lazy"
                />
                <span className="department-icon">
                  <Icon size={35} strokeWidth={1.7} />
                </span>

                <h3>{department.name}</h3>
                <p>{department.description}</p>

                <span className="card-link">
                  Explore Department <ArrowUpRight size={18} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}


