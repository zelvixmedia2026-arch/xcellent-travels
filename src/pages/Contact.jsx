
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Send,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Local Taxi",
    date: "",
    destination: "",
    message: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    // Replace this with the verified business WhatsApp number.
    const businessNumber = "91XXXXXXXXXX";

    if (businessNumber.includes("X")) {
      alert("Please configure the business WhatsApp number first.");
      return;
    }

    const message = `
XCELLENT TRAVELS - NEW ENQUIRY

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Travel Date: ${form.date}
Destination: ${form.destination}
Message: ${form.message}
    `;

    window.open(
      `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image contact-bg" />
        <div className="page-hero-content container">
          <div className="eyebrow light">WE ARE HERE TO HELP</div>
          <h1>Let's Talk<br /><em>Travel.</em></h1>
          <p>Tell us about your journey. Let's plan it together.</p>
        </div>
      </section>

      <section className="section-padding container contact-layout">
        <div className="contact-information">
          <div className="eyebrow">GET IN TOUCH</div>
          <h2>Let's Make Your<br />Next Trip <em>Happen.</em></h2>
          <p>
            Have a destination in mind? Need a taxi or planning
            a holiday? Send us your enquiry and we'll help you
            with the travel arrangements.
          </p>

          <div className="contact-detail">
            <MapPin />
            <div>
              <strong>Our Location</strong>
              <span>Mangalore, Karnataka, India</span>
            </div>
          </div>

          <div className="contact-detail">
            <Phone />
            <div>
              <strong>Phone</strong>
              <span>Business number to be updated</span>
            </div>
          </div>

          <div className="contact-detail">
            <Mail />
            <div>
              <strong>Email</strong>
              <span>Business email to be updated</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading">
            <span>TRAVEL ENQUIRY</span>
            <h3>Tell Us About Your Trip</h3>
          </div>

          <div className="form-row">
            <label>
              Your Name *
              <input
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={update}
                required
              />
            </label>

            <label>
              Phone Number *
              <input
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={update}
                required
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Service Required *
              <select name="service" value={form.service} onChange={update}>
                <option>Local Taxi</option>
                <option>Airport Transfer</option>
                <option>Outstation Travel</option>
                <option>Tour Package</option>
                <option>Group Travel</option>
                <option>Corporate Travel</option>
              </select>
            </label>

            <label>
              Travel Date
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={update}
              />
            </label>
          </div>

          <label>
            Destination
            <input
              name="destination"
              placeholder="Where would you like to go?"
              value={form.destination}
              onChange={update}
            />
          </label>

          <label>
            Additional Details
            <textarea
              name="message"
              rows="4"
              placeholder="Tell us more about your journey..."
              value={form.message}
              onChange={update}
            />
          </label>

          <button className="btn btn-green form-submit" type="submit">
            Send Enquiry <Send size={17} />
          </button>

          <small className="form-note">
            Your enquiry will be prepared for WhatsApp.
          </small>
        </form>
      </section>
    </>
  );
}
