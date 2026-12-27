export const demoDoctors = [
  {
    id: "D001",
    name: "Dr. Ananya Rao",
    department: "Dentistry",
    specialization: "Dental Specialist",
    status: "Available",
  },
  {
    id: "D002",
    name: "Dr. Arjun Mehta",
    department: "ENT",
    specialization: "ENT Specialist",
    status: "Available",
  },
  {
    id: "D003",
    name: "Dr. Priya Sharma",
    department: "General Surgery",
    specialization: "General Surgeon",
    status: "On Leave",
  },
  {
    id: "D004",
    name: "Dr. Rahul Verma",
    department: "General Medicine",
    specialization: "General Physician",
    status: "Available",
  },
];

export const demoDepartments = [
  "Dentistry",
  "ENT",
  "General Surgery",
  "General Medicine",
];

export const demoAppointments = [
  {
    id: "APT-1001",
    patient: "Aarav Sharma",
    phone: "9000000001",
    department: "Dentistry",
    doctor: "Dr. Ananya Rao",
    date: "2026-11-16",
    time: "10:00",
    status: "Confirmed",
  },
  {
    id: "APT-1002",
    patient: "Meera Reddy",
    phone: "9000000002",
    department: "ENT",
    doctor: "Dr. Arjun Mehta",
    date: "2026-11-16",
    time: "11:30",
    status: "Pending",
  },
  {
    id: "APT-1003",
    patient: "Vikram Patel",
    phone: "9000000003",
    department: "General Medicine",
    doctor: "Dr. Rahul Verma",
    date: "2026-11-17",
    time: "12:00",
    status: "Confirmed",
  },
  {
    id: "APT-1004",
    patient: "Sneha Kapoor",
    phone: "9000000004",
    department: "General Surgery",
    doctor: "Dr. Priya Sharma",
    date: "2026-11-18",
    time: "15:00",
    status: "Pending",
  },
  {
    id: "APT-1005",
    patient: "Rohan Nair",
    phone: "9000000005",
    department: "Dentistry",
    doctor: "Dr. Ananya Rao",
    date: "2026-11-13",
    time: "09:30",
    status: "Completed",
  },
];

export const appointmentStatuses = [
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled",
];
