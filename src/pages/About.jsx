
import { Link } from "react-router-dom";
import { ArrowUpRight, Target, Eye, Heart } from "lucide-react";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image about-bg" />
        <div className="page-hero-content container">
          <div className="eyebrow light">GET TO KNOW US</div>
          <h1>Our Story.<br /><em>Our Journey.</em></h1>
          <p>Making every journey a memorable experience.</p>
        </div>
      </section>

      <section className="section-padding container about-intro">
        <div>
          <div className="eyebrow">ABOUT XCELLENT TRAVELS</div>
          <h2>Travel Is About<br />The <em>Experience.</em></h2>
        </div>
        <div>
          <p>
            XCELLENT TRAVELS is a travel service based in Mangalore,
            dedicated to making journeys more convenient and enjoyable.
          </p>
          <p>
            We bring together local taxi services, airport transfers,
            outstation transportation and holiday tour packages to
            help individuals, families and groups travel with ease.
          </p>
          <p>
            Whether it is a short city ride or a journey to a
            beautiful destination, our aim is to make the experience
            comfortable from beginning to end.
          </p>
        </div>
      </section>

      <section className="about-image-section">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
          alt="Scenic travel landscape"
        />
        <div className="about-image-text">
          <span>GO FURTHER. EXPERIENCE MORE.</span>
        </div>
      </section>

      <section className="section-padding container">
        <div className="center-heading">
          <div className="eyebrow">WHAT DRIVES US</div>
          <h2>Our <em>Purpose.</em></h2>
        </div>

        <div className="purpose-grid">
          <div className="purpose-card">
            <Target />
            <h3>Our Mission</h3>
            <p>
              To provide convenient, comfortable and dependable
              travel experiences for every journey.
            </p>
          </div>
          <div className="purpose-card">
            <Eye />
            <h3>Our Vision</h3>
            <p>
              To become a trusted travel partner for people
              exploring Mangalore and destinations beyond.
            </p>
          </div>
          <div className="purpose-card">
            <Heart />
            <h3>Our Values</h3>
            <p>
              Comfort, customer convenience, transparency
              and a commitment to better travel experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section container">
        <div>
          <div className="eyebrow light">READY TO EXPLORE?</div>
          <h2>Let's Plan Something <em>Wonderful.</em></h2>
        </div>
        <Link to="/contact" className="btn btn-gold">
          Contact Us <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  );
}
