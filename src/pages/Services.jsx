
import { Link } from "react-router-dom";
import {
  CarFront,
  Plane,
  MapPinned,
  Compass,
  Users,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: CarFront,
    number: "01",
    title: "Local Taxi Services",
    desc: "Convenient transportation for city travel, shopping, appointments and everyday journeys around Mangalore.",
    tags: ["City rides", "Local travel"],
  },
  {
    icon: Plane,
    number: "02",
    title: "Airport Transfers",
    desc: "Plan convenient airport pickups and drop-offs with travel arrangements suited to your schedule.",
    tags: ["Airport pickup", "Airport drop"],
  },
  {
    icon: MapPinned,
    number: "03",
    title: "Outstation Travel",
    desc: "Travel beyond Mangalore with comfortable transportation for intercity trips and long-distance journeys.",
    tags: ["One-way trips", "Round trips"],
  },
  {
    icon: Compass,
    number: "04",
    title: "Tour Packages",
    desc: "Explore scenic destinations, cultural attractions and holiday experiences with planned travel packages.",
    tags: ["Family tours", "Holiday trips"],
  },
  {
    icon: Users,
    number: "05",
    title: "Group Travel",
    desc: "Travel together for family outings, group holidays, events and special occasions.",
    tags: ["Group outings", "Family trips"],
  },
  {
    icon: BriefcaseBusiness,
    number: "06",
    title: "Corporate Travel",
    desc: "Travel arrangements for business meetings, professional visits and corporate transportation needs.",
    tags: ["Business trips", "Professional travel"],
  },
];

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image services-bg" />
        <div className="page-hero-content container">
          <div className="eyebrow light">TRAVEL WITHOUT LIMITS</div>
          <h1>Our Services.<br /><em>Your Journey.</em></h1>
          <p>Everything you need for a better travel experience.</p>
        </div>
      </section>

      <section className="section-padding container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">WHAT WE OFFER</div>
            <h2>Travel, <em>Simplified.</em></h2>
          </div>
          <p className="heading-description">
            From local transportation to memorable holidays,
            discover travel services designed around your needs.
          </p>
        </div>

        <div className="services-list-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div className="service-detail-card" key={service.number}>
                <div className="detail-card-top">
                  <span>{service.number}</span>
                  <Icon size={29} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="service-tags">
                  {service.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <Link to="/contact" className="text-link">
                  Enquire Now <ArrowUpRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="cta-section container">
        <div>
          <div className="eyebrow light">YOUR JOURNEY AWAITS</div>
          <h2>Where Would You Like <em>To Go?</em></h2>
          <p>Share your travel plans with us.</p>
        </div>
        <Link to="/contact" className="btn btn-gold">
          Plan Your Trip <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  );
}
