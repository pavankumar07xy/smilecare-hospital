import { useState } from "react";
import { useSearchParams, Link } from "react-router";
import {
  CalendarDays, ArrowLeft, ArrowRight,
  CheckCircle2, Send
} from "lucide-react";
import { doctors, departmentNames } from "../data/doctors";

import { saveAppointmentRequest } from "../utils/appointmentRequests";
import AppointmentToken from "../components/AppointmentToken";

const getToday = () => {
  const now = new Date();
  const local = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  );
  return local.toISOString().slice(0, 10);
};

export default function AppointmentPage() {
  const [params] = useSearchParams();
  const preselected = doctors.find(
    (d) => d.id === params.get("doctor")
  );

  const [form, setForm] = useState(() => ({
    name: "",
    phone: "",
    email: "",
    department: preselected?.department ||
      (departmentNames.includes(params.get("department"))
        ? params.get("department")
        : ""),
    doctorId: preselected?.id || "",
    date: "",
    time: "",
    consent: false,
  }));

  const [review, setReview] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const availableDoctors = doctors.filter(
    (doctor) => doctor.department === form.department
  );

  const chosenDoctor = doctors.find(
    (doctor) => doctor.id === form.doctorId
  );

  const update = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "department" ? { doctorId: "" } : {}),
    }));
  };

  const today = getToday();

  const prepareReview = (event) => {
    event.preventDefault();

    if (form.date < getToday()) {
      alert("Please choose today or a future date.");
      return;
    }

    setReview(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sendAppointment = () => {
    if (submitted) return;
    if (form.date < getToday()) {
      setSubmitError("Please edit your request and choose today or a future date.");
      return;
    }
    try {
      const saved = saveAppointmentRequest({ ...form, doctor: chosenDoctor?.name });
      setSubmitted(saved);
      setSubmitError("");
    } catch {
      setSubmitError("Unable to save your request in this browser. Please try again.");
    }
  };

  return (
    <main className="booking-page">
      <section className="booking-heading">
        <div className="container">
          <Link to="/doctors" className="back-link">
            <ArrowLeft size={17} /> Doctors
          </Link>
          <span className="eyebrow">APPOINTMENT REQUEST</span>
          <h1>Book Your Consultation</h1>
          <p>Choose a doctor and share your preferred appointment details.</p>
        </div>
      </section>

      <section className="section">
        <div className="container booking-layout">
          <div className="booking-main">
            {!review ? (
              <form onSubmit={prepareReview} className="booking-form">
                <h2>Patient Contact Details</h2>

                <div className="form-grid">
                  <label>
                    Full Name *
                    <input
                      name="name"
                      value={form.name}
                      onChange={update}
                      maxLength={100}
                      required
                      placeholder="Enter full name"
                    />
                  </label>

                  <label>
                    Mobile Number *
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update}
                      required
                      pattern="[0-9+() -]{7,20}"
                      placeholder="Enter mobile number"
                    />
                  </label>

                  <label>
                    Email Address *
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      required
                      placeholder="Enter email"
                    />
                  </label>

                  <label>
                    Department *
                    <select
                      name="department"
                      value={form.department}
                      onChange={update}
                      required
                    >
                      <option value="">Select Department</option>
                      {departmentNames.map((name) => (
                        <option key={name}>{name}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Preferred Doctor
                    <select
                      name="doctorId"
                      value={form.doctorId}
                      onChange={update}
                    >
                      <option value="">Any Available Doctor</option>
                      {availableDoctors.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                          {doctor.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Preferred Date *
                    <input
                      name="date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={update}
                      required
                    />
                  </label>

                  <label>
                    Preferred Time *
                    <select
                      name="time"
                      value={form.time}
                      onChange={update}
                      required
                    >
                      <option value="">Select Time</option>
                      <option>Morning</option>
                      <option>Afternoon</option>
                      <option>Evening</option>
                    </select>
                  </label>
                </div>

                <label className="booking-consent">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={update}
                    required
                  />
                  <span>
                    I agree to share my contact details
                    with the clinic for this appointment enquiry.
                  </span>
                </label>

                <button type="submit" className="btn btn-primary">
                  Review Request <ArrowRight size={18} />
                </button>
              </form>
            ) : (
              <div className="booking-review">
                <CheckCircle2 size={45} />
                <h2>Review Your Appointment Enquiry</h2>
                <p>Please check your details before sending your request.</p>

                <dl className="review-details">
                  <dt>Name</dt><dd>{form.name}</dd>
                  <dt>Phone</dt><dd>{form.phone}</dd>
                  <dt>Email</dt><dd>{form.email}</dd>
                  <dt>Department</dt><dd>{form.department}</dd>
                  <dt>Doctor</dt>
                  <dd>{chosenDoctor?.name || "Any Available Doctor"}</dd>
                  <dt>Date</dt><dd>{form.date}</dd>
                  <dt>Time Preference</dt><dd>{form.time}</dd>
                </dl>

                <p className="booking-notice">
                  Demo mode: your request is saved in this browser for the demo dashboard.
                  It is not delivered to the hospital or confirmed as an appointment.
                </p>
                {submitted && (
                  <p role="status" className="booking-notice">
                    Appointment request saved. Status: Pending.<br />
                    Reference: {submitted.id}<br />
                    <Link to="/admin?tab=appointments">View My Request in Dashboard</Link>
                  </p>
                )}
                {submitError && <p role="alert">{submitError}</p>}

                <div className="review-buttons">
                  <button
                    type="button"
                    className="btn btn-outline"
                    disabled={Boolean(submitted)}
                    onClick={() => setReview(false)}
                  >
                    <ArrowLeft size={18} /> Edit Details
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={Boolean(submitted)}
                    onClick={sendAppointment}
                  >
                    <Send size={18} /> {submitted ? "Request Saved" : "Send My Appointment"}
                  </button>
                </div>
              </div>
            )}
            {submitted && <AppointmentToken appointment={submitted} />}
          </div>

          <aside className="booking-sidebar">
            <CalendarDays size={34} />
            <h3>Appointment Information</h3>
            <p>
              Your selected date and time are preferences,
              not live availability.
            </p>
            <div className="booking-sidebar-divider" />
            <p>
              Our booking process will be connected to
              the hospital's appointment system before launch.
            </p>
            <small>
              For urgent or emergency care, use the appropriate
              local emergency service.
            </small>
          </aside>
        </div>
      </section>
    </main>
  );
}
