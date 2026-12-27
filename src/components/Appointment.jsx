import { saveAppointmentRequest } from "../utils/appointmentRequests";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { CalendarDays, ArrowRight } from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  department: "",
  date: "",
  message: "",
};

export default function Appointment() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [searchParams] = useSearchParams();
  const selectedDepartment = searchParams.get("department");

  useEffect(() => {
    const allowed = [
      "Dentistry", "ENT",
      "General Surgery", "General Medicine"
    ];

    if (allowed.includes(selectedDepartment)) {
      setForm((prev) => ({
        ...prev,
        department: selectedDepartment
      }));
    }
  }, [selectedDepartment]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    if (submitted) return;
    try {
      const now = new Date();
      const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      if (form.date < today) {
        setSubmitError("Please choose today or a future date.");
        return;
      }
      const savedRequest = saveAppointmentRequest(form);
      setSubmitted(savedRequest.id);
      setSubmitError("");
    } catch {
      setSubmitError("Unable to save your request in this browser. Please try again.");
    }
  };

  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  return (
    <section id="appointment" className="appointment-section section">
      <div className="container appointment-grid">
        <div className="appointment-intro">
          <span className="eyebrow">BOOK A CONSULTATION</span>
          <h2>Your Health, Our Priority.</h2>
          <p>
            Share your appointment preferences and our team
            can follow up once your enquiry is received.
          </p>

          <div className="appointment-points">
            <span><CalendarDays size={20} /> Choose your department</span>
            <span><CalendarDays size={20} /> Select a preferred date</span>
            <span><CalendarDays size={20} /> Request a consultation</span>
          </div>

          <small>
            An enquiry is not a confirmed appointment.
            For emergencies, contact local emergency services.
          </small>
        </div>

        <form className="appointment-form" onSubmit={submit}>
          <h3>Request an Appointment</h3>

          <div className="form-grid">
            <label>
              Full Name *
              <input
                name="name"
                value={form.name}
                onChange={update}
                required
                maxLength={100}
                placeholder="Enter your name"
              />
            </label>

            <label>
              Phone Number *
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={update}
                required
                pattern="[0-9+() -]{7,20}"
                placeholder="Your contact number"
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
                <option>Dentistry</option>
                <option>ENT</option>
                <option>General Surgery</option>
                <option>General Medicine</option>
              </select>
            </label>

            <label>
              Preferred Date *
              <input
                type="date"
                name="date"
                min={localDate}
                value={form.date}
                onChange={update}
                required
              />
            </label>
          </div>

          <label>
            Additional Notes (optional)
            <textarea
              name="message"
              rows="3"
              value={form.message}
              onChange={update}
              maxLength={500}
              placeholder="General appointment preferences only"
            />
          </label>

          <p className="form-note">
            Please do not enter sensitive medical information
            in this preliminary enquiry form.
          </p>

          <p className="form-note">Demo mode: requests stay in this browser and appear in the demo dashboard. They are not delivered to the hospital.</p>
          {submitted && <p role="status">Appointment request saved in this browser. Status: Pending.<br />Reference: {submitted}<br /><Link to="/admin?tab=appointments">View My Request in Dashboard</Link></p>}
          {submitError && <p role="alert">{submitError}</p>}
          <button type="submit" className="btn btn-primary" disabled={submitted}>
            {submitted ? "Request Saved" : "Send My Appointment"} <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}



