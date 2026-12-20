
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Plane,
  Map,
  CarFront,
  Compass,
  ShieldCheck,
  Clock3,
  Sparkles,
  Star,
} from "lucide-react";

const services = [
  {
    icon: CarFront,
    title: "Local Taxi",
    desc: "Comfortable city rides and convenient local transportation.",
  },
  {
    icon: Plane,
    title: "Airport Transfers",
    desc: "Reliable transfers for smooth arrivals and departures.",
  },
  {
    icon: Map,
    title: "Outstation Trips",
    desc: "Discover destinations beyond the city in comfort.",
  },
  {
    icon: Compass,
    title: "Tour Packages",
    desc: "Explore memorable destinations with planned journeys.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Comfort First",
    desc: "A travel experience focused on your comfort and convenience.",
  },
  {
    icon: Clock3,
    title: "Reliable Travel",
    desc: "Plan your journey with dependable travel arrangements.",
  },
  {
    icon: Sparkles,
    title: "Personalised Trips",
    desc: "Travel plans designed around your destination and preferences.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content container">
          <div className="eyebrow light">
            <span /> YOUR JOURNEY, OUR PRIORITY
          </div>

          <h1>
            Travel Beyond.
            <br />
            <em>Experience More.</em>
          </h1>

          <p>
            Discover a better way to travel with comfortable rides,
            memorable tours and journeys designed around you.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="btn btn-gold">
              Plan Your Journey <ArrowUpRight size={18} />
            </Link>
            <Link to="/services" className="btn btn-outline-light">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="hero-bottom container">
          <span>MANGALORE · KARNATAKA</span>
          <span>TRAVEL WITH CONFIDENCE</span>
        </div>
      </section>

      <section className="intro-section section-padding container">
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"
            alt="Beautiful mountain travel destination"
          />
          <div className="image-caption">
            <span>THE ART OF TRAVEL</span>
            <strong>Make Every Journey Count.</strong>
          </div>
        </div>

        <div className="intro-copy">
          <div className="eyebrow">WELCOME TO XCELLENT TRAVELS</div>
          <h2>
            More Than Just
            <br />A <em>Journey.</em>
          </h2>

          <p>
            At XCELLENT TRAVELS, we believe every journey should
            be comfortable, convenient and memorable. From everyday
            city travel to exciting holiday experiences, we help
            make getting there a pleasure.
          </p>

          <p>
            Based in Mangalore, we bring together taxi services,
            outstation travel and tour packages under one roof.
          </p>

          <Link to="/about" className="text-link">
            Discover Our Story <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="services-section section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">TRAVEL YOUR WAY</div>
              <h2>Journeys Made <em>Exceptional.</em></h2>
            </div>
            <Link to="/services" className="text-link">
              View All Services <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link to="/services" className="service-card" key={service.title}>
                  <span className="service-number">0{index + 1}</span>
                  <div className="service-icon"><Icon size={27} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <span className="service-arrow"><ArrowUpRight /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="destination-section">
        <div className="destination-photo" />
        <div className="destination-content">
          <div className="eyebrow light">THE WORLD IS WAITING</div>
          <h2>
            Find Your Next
            <br /><em>Beautiful Escape.</em>
          </h2>
          <p>
            From peaceful coastal getaways to scenic mountain
            destinations, let your next adventure begin with us.
          </p>
          <Link to="/contact" className="btn btn-gold">
            Explore Tour Packages <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="fleet-section section-padding container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">TRAVEL IN COMFORT</div>
            <h2>Choose Your <em>Ride.</em></h2>
          </div>
          <Link to="/fleet" className="text-link">
            Explore Our Fleet <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="fleet-preview-grid">
          <div className="fleet-preview">
            <img
              src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85"
              alt="Premium sedan car"
            />
            <div><h3>Premium Sedans</h3><span>Everyday comfort</span></div>
          </div>
          <div className="fleet-preview">
            <img
              src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85"
              alt="SUV vehicle"
            />
            <div><h3>Luxury SUVs</h3><span>Space meets comfort</span></div>
          </div>
          <div className="fleet-preview">
            <img
              src="https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=900&q=85"
              alt="Passenger travel van"
            />
            <div><h3>Group Travel</h3><span>Journeys together</span></div>
          </div>
        </div>
      </section>

      <section className="benefits-section section-padding">
        <div className="container">
          <div className="center-heading">
            <div className="eyebrow">THE XCELLENT DIFFERENCE</div>
            <h2>Travel With <em>Peace of Mind.</em></h2>
          </div>

          <div className="benefit-grid">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div className="benefit-card" key={item.title}>
                  <Icon size={29} />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section container">
        <div>
          <div className="eyebrow light">LET'S MAKE IT HAPPEN</div>
          <h2>Your Next Journey Starts <em>Here.</em></h2>
          <p>Tell us where you want to go. We'll help plan the journey.</p>
        </div>
        <Link to="/contact" className="btn btn-gold">
          Get in Touch <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
