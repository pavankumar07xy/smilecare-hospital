import { Link, useParams } from "react-router";
import { departments } from "../data/departments";
import DepartmentLayout from "../components/DepartmentLayout";

export default function DepartmentPage() {
  const { slug } = useParams();
  const department = departments[slug];

  if (!department) {
    return (
      <main className="not-found">
        <h1>Department Not Found</h1>
        <p>We couldn't find that department.</p>
        <Link to="/" className="btn btn-primary">
          Return Home
        </Link>
      </main>
    );
  }

  return <DepartmentLayout department={department} />;
}
