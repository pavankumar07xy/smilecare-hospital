import { demoAppointments } from "../data/demoHospital.js";

export const APPOINTMENT_STORAGE_KEY = "smilecare_demo_appointments_v1";
const INITIAL_SNAPSHOT = JSON.stringify(demoAppointments);

export function getAppointmentsSnapshot() {
  try {
    const saved = localStorage.getItem(APPOINTMENT_STORAGE_KEY);
    if (!saved) return INITIAL_SNAPSHOT;
    const records = JSON.parse(saved);
    return Array.isArray(records) && records.every(record =>
      record && ["id", "patient", "phone", "department", "doctor", "date", "time", "status"]
        .every(key => typeof record[key] === "string")
    ) ? saved : INITIAL_SNAPSHOT;
  } catch {
    return INITIAL_SNAPSHOT;
  }
}

export function subscribeAppointments(onChange) {
  const onStorage = (event) => {
    if (event.key === APPOINTMENT_STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("focus", onChange);
  window.addEventListener("pageshow", onChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener("appointments-updated", onChange);
  return () => {
    window.removeEventListener("focus", onChange);
    window.removeEventListener("pageshow", onChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("appointments-updated", onChange);
  };
}

export function updateAppointments(update) {
  const records = JSON.parse(getAppointmentsSnapshot());
  const next = typeof update === "function" ? update(records) : update;
  localStorage.setItem(APPOINTMENT_STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("appointments-updated"));
}

export function saveAppointmentRequest(form) {
  const appointment = {
    id: `APT-${crypto.randomUUID()}`,
    patient: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email?.trim() || "",
    department: form.department,
    doctor: form.doctor || "Any Available Doctor",
    date: form.date,
    time: form.time || "To be arranged",
    status: "Pending",
  };
  updateAppointments(records => [appointment, ...records]);
  if (!JSON.parse(getAppointmentsSnapshot()).some(record => record.id === appointment.id)) {
    throw new Error("The appointment request could not be verified in storage");
  }
  return appointment;
}

