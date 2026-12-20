import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Camera,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            <span className="brand-mark">X</span>
            <span className="brand-text">
              <strong>XCELLENT</strong>
              <small>TRAVELS · MANGALORE</small>
            </span>
          </Link>

          <p>
            Every journey deserves something exceptional.
            Travel comfortably, explore freely and create
            memories along the way.
          </p>

          <div className="social-links">
  <a href="#" aria-label="Instagram">
    <Camera size={20} />
  </a>

  <a href="#" aria-label="Facebook" className="facebook-icon">
    f
  </a>
</div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/fleet">Our Fleet</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
          <Link to="/services">Local Taxi</Link>
          <Link to="/services">Airport Transfers</Link>
          <Link to="/services">Outstation Travel</Link>
          <Link to="/services">Tour Packages</Link>
          <Link to="/services">Group Travel</Link>
        </div>

        <div className="footer-column footer-contact">
          <h4>Get in Touch</h4>
          <p><MapPin /> Mangalore, Karnataka, India</p>
          <p><Phone /> Contact number to be updated</p>
          <p><Mail /> Email to be updated</p>

          <Link to="/contact" className="footer-enquiry">
            Make an enquiry <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} XCELLENT TRAVELS.
          All rights reserved.
        </span>
        <span>
          Designed by <strong>ZELVIX MEDIA</strong>
        </span>
      </div>
    </footer>
  );
}
