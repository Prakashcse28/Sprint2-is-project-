// ViewBookings.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ViewBookings.css";

const demoBookings = [
  { id: "HTL2A9B", type: "Hotel", icon: "🏨", title: "Deluxe Room", detail: "Check-in: 15 Mar → 18 Mar, 2 guests", status: "Confirmed", statusColor: "#388e3c" },
  { id: "RST3X7C", type: "Restaurant", icon: "🍽️", title: "Table for 4", detail: "Booked: 16 Mar, 7:30 PM | Occasion: Birthday", status: "Confirmed", statusColor: "#388e3c" },
  { id: "CAB1M4D", type: "Cab", icon: "🚕", title: "Sedan - Airport Transfer", detail: "MG Road → Airport, 17 Mar, 5:00 AM", status: "Upcoming", statusColor: "#f57f17" },
];

const filters = ["All", "Hotel", "Restaurant", "Cab"];

function ViewBookings() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? demoBookings
    : demoBookings.filter(b => b.type === activeFilter);

  return (
    <div className="vb-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> › <span>My Bookings</span>
      </div>

      <div className="vb-header">
        <h2 className="page-title"><span className="icon">📋</span> My Bookings</h2>
        <div className="filter-tabs">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-tab ${activeFilter === f ? "active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state card">
          <p className="empty-icon">📭</p>
          <p className="empty-text">No bookings found for this category.</p>
          <Link to="/" className="btn-secondary">Start Booking</Link>
        </div>
      ) : (
        <div className="bookings-list">
          {filtered.map(b => (
            <div key={b.id} className="booking-item card">
              <div className="booking-item-icon">{b.icon}</div>
              <div className="booking-item-body">
                <div className="booking-item-meta">
                  <span className="booking-type-badge">{b.type}</span>
                  <span className="booking-id">#{b.id}</span>
                </div>
                <h3 className="booking-item-title">{b.title}</h3>
                <p className="booking-item-detail">{b.detail}</p>
              </div>
              <div className="booking-item-status">
                <span className="status-badge" style={{ color: b.statusColor, background: b.statusColor + "18" }}>
                  {b.status}
                </span>
                <button className="btn-cancel">Cancel</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="vb-cta card">
        <p>Want to make a new booking?</p>
        <div className="vb-cta-links">
          <Link to="/hotel" className="btn-secondary">🏨 Hotel</Link>
          <Link to="/restaurant" className="btn-secondary">🍽️ Restaurant</Link>
          <Link to="/cab" className="btn-secondary">🚕 Cab</Link>
        </div>
      </div>
    </div>
  );
}

export default ViewBookings;
