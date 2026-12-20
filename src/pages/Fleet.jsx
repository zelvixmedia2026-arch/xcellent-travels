
import { Link } from "react-router-dom";
import { ArrowUpRight, Users, Luggage } from "lucide-react";

const vehicles = [
  {
    name: "Sedan",
    category: "EVERYDAY COMFORT",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1100&q=85",
    desc: "A comfortable choice for city rides, airport transfers and outstation journeys.",
    capacity: "Typically 3–4 passengers",
    luggage: "Standard luggage space",
  },
  {
    name: "SUV",
    category: "SPACE & VERSATILITY",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1100&q=85",
    desc: "Enjoy additional cabin space for family journeys and longer road trips.",
    capacity: "Typically 5–7 passengers",
    luggage: "Spacious luggage area",
  },
  {
    name: "Innova",
    category: "FAMILY TRAVEL",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1100&q=85",
    desc: "A practical option for family outings, group journeys and comfortable travel.",
    capacity: "Typically 6–7 passengers",
    luggage: "Flexible luggage space",
  },
  {
    name: "Tempo Traveller",
    category: "GROUP EXPERIENCES",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1100&q=85",
    desc: "Travel together for tours, family gatherings and group adventures.",
    capacity: "Multiple seating configurations",
    luggage: "Suitable for group luggage",
  },
];

export default function Fleet() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image fleet-bg" />
        <div className="page-hero-content container">
          <div className="eyebrow light">COMFORT ON EVERY ROAD</div>
          <h1>Find Your<br /><em>Perfect Ride.</em></h1>
          <p>The right vehicle makes every journey better.</p>
        </div>
      </section>

      <section className="section-padding container">
        <div className="center-heading">
          <div className="eyebrow">OUR VEHICLE OPTIONS</div>
          <h2>Travel In <em>Your Style.</em></h2>
          <p>
            Choose a vehicle category that suits your travel
            plans, group size and comfort requirements.
          </p>
        </div>

        <div className="vehicle-grid">
          {vehicles.map(vehicle => (
            <article className="vehicle-card" key={vehicle.name}>
              <div className="vehicle-image">
                <img src={vehicle.image} alt={vehicle.name} />
                <span>{vehicle.category}</span>
              </div>

              <div className="vehicle-content">
                <h3>{vehicle.name}</h3>
                <p>{vehicle.desc}</p>

                <div className="vehicle-info">
                  <span><Users size={17} /> {vehicle.capacity}</span>
                  <span><Luggage size={17} /> {vehicle.luggage}</span>
                </div>

                <Link to="/contact" className="text-link">
                  Enquire About This Vehicle <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section container">
        <div>
          <div className="eyebrow light">LET'S GET YOU MOVING</div>
          <h2>Found Your <em>Ride?</em></h2>
          <p>Contact us for vehicle availability and travel details.</p>
        </div>
        <Link to="/contact" className="btn btn-gold">
          Request a Booking <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  );
}
