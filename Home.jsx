// Home.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

const services = [
  {
    icon: "🏨",
    title: "Hotel Booking",
    description: "Find and book the perfect hotel room at the best prices.",
    path: "/hotel",
    color: "#e3f2fd",
    accent: "#1976d2",
    badge: "1000+ Hotels",
  },
  {
    icon: "🍽️",
    title: "Restaurant Booking",
    description: "Reserve a table at top restaurants near you.",
    path: "/restaurant",
    color: "#fce4ec",
    accent: "#c2185b",
    badge: "500+ Restaurants",
  },
  {
    icon: "🚕",
    title: "Cab Booking",
    description: "Book a cab for comfortable and affordable rides.",
    path: "/cab",
    color: "#fff8e1",
    accent: "#f57f17",
    badge: "Instant Booking",
  },
];

const offers = [
  { label: "HOTEL20", desc: "20% off on hotel bookings", icon: "🏨" },
  { label: "FOODIE10", desc: "10% off on restaurant bookings", icon: "🍽️" },
  { label: "RIDE50", desc: "₹50 off on your first cab ride", icon: "🚕" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero-banner">
        <div className="hero-content">
          <p className="hero-sub">India's #1 Booking Platform</p>
          <h1 className="hero-title">Book Hotels, Tables & Cabs in Seconds</h1>
          <p className="hero-desc">Millions of happy customers. Verified listings. Instant confirmations.</p>
          <div className="hero-actions">
            <Link to="/hotel" className="btn-primary">Explore Hotels</Link>
            <Link to="/bookings" className="btn-outline-white">View My Bookings</Link>
          </div>
        </div>
        <div className="hero-stats">
          {[["1M+", "Bookings"], ["50K+", "Hotels"], ["100+", "Cities"]].map(([val, label]) => (
            <div key={label} className="stat-item">
              <span className="stat-val">{val}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Quick navigation strip */}
      <section className="quick-nav card">
        {services.map(s => (
          <Link key={s.path} to={s.path} className="quick-nav-item">
            <span className="quick-icon">{s.icon}</span>
            <span className="quick-label">{s.title}</span>
          </Link>
        ))}
        <Link to="/bookings" className="quick-nav-item">
          <span className="quick-icon">📋</span>
          <span className="quick-label">My Bookings</span>
        </Link>
      </section>

      {/* Service Cards */}
      <section className="section">
        <h2 className="section-title">Our Services</h2>
        <div className="service-grid">
          {services.map(s => (
            <div
              key={s.path}
              className="service-card card"
              style={{ "--card-accent": s.accent, "--card-bg": s.color }}
              onClick={() => navigate(s.path)}
            >
              <div className="service-icon-wrap" style={{ background: s.color }}>
                <span className="service-icon">{s.icon}</span>
              </div>
              <div className="service-body">
                <span className="service-badge" style={{ color: s.accent }}>{s.badge}</span>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.description}</p>
                <Link to={s.path} className="service-cta" style={{ color: s.accent }}>
                  Book Now →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Offers */}
      <section className="section">
        <h2 className="section-title">🔥 Today's Offers</h2>
        <div className="offers-grid">
          {offers.map(o => (
            <div key={o.label} className="offer-card card">
              <span className="offer-icon">{o.icon}</span>
              <div>
                <p className="offer-code">{o.label}</p>
                <p className="offer-desc">{o.desc}</p>
              </div>
              <button className="btn-copy" onClick={() => { navigator.clipboard?.writeText(o.label); alert(`Copied: ${o.label}`); }}>
                Copy
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="why-section card">
        <h2 className="section-title" style={{ marginBottom: 24 }}>Why Choose BookEasy?</h2>
        <div className="why-grid">
          {[
            ["✅", "Verified Listings", "Every property & service is verified by our team."],
            ["💰", "Best Price Guarantee", "Find cheaper? We'll match it."],
            ["⚡", "Instant Confirmation", "Get confirmed bookings in seconds."],
            ["🎧", "24/7 Support", "Round-the-clock customer care always available."],
          ].map(([icon, title, desc]) => (
            <div key={title} className="why-item">
              <span className="why-icon">{icon}</span>
              <h4 className="why-title">{title}</h4>
              <p className="why-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
