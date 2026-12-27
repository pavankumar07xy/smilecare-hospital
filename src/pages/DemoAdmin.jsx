import { useMemo, useState, useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router";
import {
  LayoutDashboard, CalendarDays, Users, Stethoscope,
  Building2, Settings, HeartPulse, Search, Plus,
  CheckCircle2, Clock3, Menu, X,
  ArrowUpRight, RotateCcw, ChevronRight, Trash2,
  Activity, LogOut
} from "lucide-react";
import {
  demoAppointments,
  demoDoctors,
  demoDepartments,
  appointmentStatuses
} from "../data/demoHospital";
import "../styles/demoAdmin.css";
import { getAppointmentsSnapshot, subscribeAppointments, updateAppointments } from "../utils/appointmentRequests";



const menuItems = [
  { id: "overview", name: "Overview", icon: LayoutDashboard },
  { id: "appointments", name: "Appointments", icon: CalendarDays },
  { id: "patients", name: "Patients", icon: Users },
  { id: "doctors", name: "Doctors", icon: Stethoscope },
  { id: "departments", name: "Departments", icon: Building2 },
  { id: "settings", name: "Settings", icon: Settings },
];

const initialForm = {
  patient: "",
  phone: "",
  department: "Dentistry",
  doctor: "Dr. Ananya Rao",
  date: "",
  time: "10:00",
};


function StatCard({ label, value, icon: Icon, detail }) {
  return (
    <article className="demo-stat">
      <div className="demo-stat-top">
        <span>{label}</span>
        <div className="demo-stat-icon"><Icon size={21} /></div>
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

export default function DemoAdmin() {
  const [params] = useSearchParams();
  const [page, setPage] = useState(() => params.get("tab") === "appointments" ? "appointments" : "overview");
  const snapshot = useSyncExternalStore(subscribeAppointments, getAppointmentsSnapshot);
  const appointments = useMemo(() => JSON.parse(snapshot), [snapshot]);
  const setAppointments = updateAppointments;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);



  const stats = useMemo(() => ({
    total: appointments.length,
    pending: appointments.filter(a => a.status === "Pending").length,
    confirmed: appointments.filter(a => a.status === "Confirmed").length,
    completed: appointments.filter(a => a.status === "Completed").length,
    cancelled: appointments.filter(a => a.status === "Cancelled").length,
  }), [appointments]);

  const filtered = useMemo(() => {
    return appointments.filter(a => {
      const term = search.toLowerCase().trim();
      const matchSearch =
        a.patient.toLowerCase().includes(term) ||
        a.department.toLowerCase().includes(term) ||
        a.id.toLowerCase().includes(term);

      return matchSearch &&
        (statusFilter === "All" || a.status === statusFilter);
    });
  }, [appointments, search, statusFilter]);

  const patients = useMemo(() => {
    const unique = new Map();
    appointments.forEach(a => {
      const key = a.phone;
      if (!unique.has(key)) {
        unique.set(key, {
          name: a.patient,
          phone: a.phone,
          department: a.department
        });
      }
    });
    return Array.from(unique.values());
  }, [appointments]);

  const selectPage = (id) => {
    setPage(id);
    setSidebarOpen(false);
    setSearch("");
    setStatusFilter("All");
  };

  const changeStatus = (id, status) => {
    setAppointments(prev =>
      prev.map(a => a.id === id ? { ...a, status } : a)
    );
  };

  const removeAppointment = (id) => {
    if (!window.confirm("Delete this demo appointment?")) return;
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  const updateForm = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      if (name === "department") {
        const doctor = demoDoctors.find(d => d.department === value);
        return {
          ...prev,
          department: value,
          doctor: doctor?.name || ""
        };
      }
      return { ...prev, [name]: value };
    });
  };

  const addAppointment = (e) => {
    e.preventDefault();

    const appointment = {
      ...form,
      id: `APT-${Date.now()}`,
      status: "Pending",
      patient: form.patient.trim(),
      phone: form.phone.trim()
    };

    setAppointments(prev => [appointment, ...prev]);
    setForm(initialForm);
    setShowForm(false);
    selectPage("appointments");
  };

  const resetDemo = () => {
    if (!window.confirm("Reset all demo appointments?")) return;
    setAppointments(demoAppointments);
    setSearch("");
    setStatusFilter("All");
  };

  const appointmentTable = (rows) => (
    <div className="demo-table-scroll">
      <table className="demo-table">
        <thead>
          <tr>
            <th>Patient / ID</th>
            <th>Department</th>
            <th>Doctor</th>
            <th>Date & Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(a => (
            <tr key={a.id}>
              <td>
                <strong>{a.patient}</strong>
                <small>{a.id}</small>
              </td>
              <td>{a.department}</td>
              <td>{a.doctor}</td>
              <td>
                {a.date}
                <small>{a.time}</small>
              </td>
              <td>
                <span className={`demo-status ${a.status.toLowerCase()}`}>
                  {a.status}
                </span>
              </td>
              <td>
                <div className="demo-actions">
                  <select
                    aria-label={`Change status for ${a.patient}`}
                    value={a.status}
                    onChange={e => changeStatus(a.id, e.target.value)}
                  >
                    {appointmentStatuses.map(status => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                  <button
                    title="Delete demo appointment"
                    aria-label={`Delete appointment for ${a.patient}`}
                    onClick={() => removeAppointment(a.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <div className="demo-empty">No appointments found.<p>Submit a request on this website and use the View My Request in Dashboard link on the receipt to view it here.</p><Link to="/appointments">Request an Appointment <ArrowUpRight size={16} /></Link></div>
      )}
    </div>
  );

  return (
    <div className="demo-admin">
      <aside className={`demo-sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="demo-brand">
          <div className="demo-brand-icon"><HeartPulse size={26} /></div>
          <div>
            <strong>SmileCare</strong>
            <small>Hospital Administration</small>
          </div>
          <button
            className="demo-close-menu"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="demo-menu-title">MAIN MENU</div>

        <nav className="demo-sidebar-nav">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={page === item.id ? "active" : ""}
                onClick={() => selectPage(item.id)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {page === item.id && <ChevronRight size={16} />}
              </button>
            );
          })}
        </nav>

        <div className="demo-sidebar-bottom">
          <div className="demo-sidebar-note">
            <span className="demo-live-dot" />
            Demo Mode
            <small>No database connection</small>
          </div>
          <Link to="/">
            <LogOut size={17} /> Back to Website
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="demo-mobile-overlay"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="demo-workspace">
        <header className="demo-header">
          <div className="demo-header-left">
            <button
              className="demo-mobile-menu"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>
            <div>
              <span className="demo-breadcrumb">
                Hospital / {menuItems.find(m => m.id === page)?.name}
              </span>
              <h2>{menuItems.find(m => m.id === page)?.name}</h2>
            </div>
          </div>

          <div className="demo-header-right">
            <span className="demo-mode-tag">DEMO</span>
            <div className="demo-avatar">AD</div>
            <div className="demo-admin-name">
              <strong>Demo Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <main className="demo-main">
          {page === "overview" && (
            <>
              <div className="demo-welcome">
                <div>
                  <span>SMILECARE MANAGEMENT</span>
                  <h1>Welcome to your Hospital Dashboard</h1>
                  <p>
                    Here's an overview of your sample hospital
                    appointments and medical departments.
                  </p>
                </div>
                <button
                  className="demo-primary-btn"
                  onClick={() => setShowForm(true)}
                >
                  <Plus size={18} /> New Appointment
                </button>
              </div>

              <div className="demo-stats-grid">
                <StatCard label="Total Appointments" value={stats.total}
                  icon={CalendarDays} detail="All demo requests" />
                <StatCard label="Pending Requests" value={stats.pending}
                  icon={Clock3} detail="Awaiting review" />
                <StatCard label="Confirmed" value={stats.confirmed}
                  icon={CheckCircle2} detail="Approved appointments" />
                <StatCard label="Completed" value={stats.completed}
                  icon={Activity} detail="Finished visits" />
              </div>

              <div className="demo-overview-grid">
                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h3>Recent Appointments</h3>
                      <p>Latest appointment requests</p>
                    </div>
                    <button
                      className="demo-text-btn"
                      onClick={() => selectPage("appointments")}
                    >
                      View All <ArrowUpRight size={17} />
                    </button>
                  </div>
                  {appointmentTable(appointments.slice(0, 5))}
                </section>

                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h3>Department Overview</h3>
                      <p>Appointments by specialty</p>
                    </div>
                  </div>

                  <div className="demo-dept-list">
                    {demoDepartments.map(department => {
                      const count = appointments.filter(
                        a => a.department === department
                      ).length;
                      const width = stats.total
                        ? (count / stats.total) * 100 : 0;

                      return (
                        <div className="demo-dept-item" key={department}>
                          <div>
                            <strong>{department}</strong>
                            <span>{count}</span>
                          </div>
                          <div className="demo-progress">
                            <span style={{ width: `${width}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </>
          )}

          {page === "appointments" && (
            <section className="demo-panel">
              <div className="demo-panel-heading">
                <div>
                  <h3>Appointment Management</h3>
                  <p>{filtered.length} matching requests</p>
                </div>
                <button
                  className="demo-primary-btn"
                  onClick={() => setShowForm(true)}
                >
                  <Plus size={18} /> Add Appointment
                </button>
              </div>

              <div className="demo-filters">
                <label className="demo-search">
                  <Search size={18} />
                  <input
                    placeholder="Search patient, ID or department"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </label>
                <select
                  aria-label="Filter appointment status"
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  {appointmentStatuses.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>
              {appointmentTable(filtered)}
            </section>
          )}

          {page === "patients" && (
            <section className="demo-panel">
              <div className="demo-panel-heading">
                <div>
                  <h3>Patient Directory</h3>
                  <p>Demo contacts from appointment records</p>
                </div>
              </div>
              <div className="demo-patient-grid">
                {patients.map((patient) => (
                  <div className="demo-patient-card" key={patient.phone}>
                    <div className="demo-patient-avatar">
                      {patient.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{patient.name}</strong>
                      <p>{patient.phone}</p>
                      <small>{patient.department}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {page === "doctors" && (
            <section className="demo-panel">
              <div className="demo-panel-heading">
                <div>
                  <h3>Medical Specialists</h3>
                  <p>Sample staff profiles</p>
                </div>
              </div>
              <div className="demo-doctor-grid">
                {demoDoctors.map(doctor => (
                  <article className="demo-doctor-card" key={doctor.id}>
                    <div className="demo-doctor-avatar">
                      <Stethoscope size={32} />
                    </div>
                    <h3>{doctor.name}</h3>
                    <p>{doctor.specialization}</p>
                    <span>{doctor.department}</span>
                    <small>{doctor.status}</small>
                  </article>
                ))}
              </div>
            </section>
          )}

          {page === "departments" && (
            <section className="demo-panel">
              <div className="demo-panel-heading">
                <div>
                  <h3>Hospital Departments</h3>
                  <p>Four core medical specialties</p>
                </div>
              </div>

              <div className="demo-department-grid">
                {demoDepartments.map((department, i) => (
                  <article key={department}>
                    <Building2 size={30} />
                    <span>DEPARTMENT {String(i + 1).padStart(2, "0")}</span>
                    <h3>{department}</h3>
                    <p>
                      {demoDoctors.filter(
                        d => d.department === department
                      ).length} sample specialist
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {page === "settings" && (
            <section className="demo-panel demo-settings">
              <h3>Demo Dashboard Settings</h3>
              <p><strong>Hospital:</strong> SmileCare Dental Clinic & Hospital</p>
              <p><strong>Mode:</strong> Local frontend demonstration</p>
              <p><strong>Database:</strong> Not connected</p>
              <p>
                Changes to demo appointments are saved in
                this browser using localStorage.
              </p>
              <button className="demo-reset-btn" onClick={resetDemo}>
                <RotateCcw size={18} />
                Reset Sample Appointments
              </button>
            </section>
          )}
        </main>
      </div>

      {showForm && (
        <div className="demo-modal-backdrop" onClick={() => setShowForm(false)}>
          <div
            className="demo-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-form-title"
            onClick={e => e.stopPropagation()}
          >
            <div className="demo-modal-heading">
              <h2 id="demo-form-title">New Appointment</h2>
              <button
                aria-label="Close form"
                onClick={() => setShowForm(false)}
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={addAppointment}>
              <label>
                Patient Name
                <input name="patient" required
                  value={form.patient} onChange={updateForm} />
              </label>
              <label>
                Phone Number
                <input name="phone" required type="tel"
                  value={form.phone} onChange={updateForm} />
              </label>
              <label>
                Department
                <select name="department"
                  value={form.department} onChange={updateForm}>
                  {demoDepartments.map(name => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label>
                Doctor
                <select name="doctor"
                  value={form.doctor} onChange={updateForm}>
                  {demoDoctors
                    .filter(d => d.department === form.department)
                    .map(d => <option key={d.id}>{d.name}</option>)}
                </select>
              </label>

              <div className="demo-form-row">
                <label>
                  Date
                  <input type="date" name="date" required
                    value={form.date} onChange={updateForm} />
                </label>
                <label>
                  Time
                  <input type="time" name="time" required
                    value={form.time} onChange={updateForm} />
                </label>
              </div>

              <button className="demo-primary-btn" type="submit">
                <Plus size={18} /> Add Demo Appointment
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


