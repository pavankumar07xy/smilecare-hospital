import {
  HeartPulse, MapPin, Phone,
  Mail, Clock, ArrowUpRight
} from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="hospital-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">
            <HeartPulse size={29} />
            <strong>SmileCare</strong>
          </div>
          <p>
            Dental Clinic & Multi-Specialty Hospital.
            Dentistry, ENT, General Surgery and General Medicine.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#departments">Departments</a>
          <a href="#doctors">Doctors</a>
        </div>

        <div>
          <h4>Our Departments</h4>
          <a href="#departments">Dentistry</a>
          <a href="#departments">ENT</a>
          <a href="#departments">General Surgery</a>
          <a href="#departments">General Medicine</a>
        </div>

        <div>
          <h4>Contact Information</h4>
          <p><MapPin size={17} /> Clinic address to be added</p>
          <p><Phone size={17} /> Phone number to be added</p>
          <p><Mail size={17} /> Email address to be added</p>
          <p><Clock size={17} /> Opening hours to be confirmed</p>
          <a href="#appointment" className="footer-cta">
            Request Appointment <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SmileCare.</span>
        <span>Compassion • Care • Trust</span>
      </div>
    </footer>
  );
}
