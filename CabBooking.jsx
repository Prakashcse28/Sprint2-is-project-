// CabBooking.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Booking.css";
import "./CabBooking.css";

const cabTypes = [
  { id: "mini", label: "Mini", icon: "🚗", desc: "Upto 4 passengers", price: "₹8/km" },
  { id: "sedan", label: "Sedan", icon: "🚙", desc: "Upto 4 passengers", price: "₹12/km" },
  { id: "suv", label: "SUV", icon: "🚐", desc: "Upto 6 passengers", price: "₹18/km" },
];

function CabBooking() {
  const [form, setForm] = useState({
    customerName: "",
    pickupLocation: "",
    dropLocation: "",
    cabType: "mini",
    date: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:8080/booking/create", { ...form, bookingTime: new Date() });
    } catch {}
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="booking-card card">
          <div className="success-screen">
            <div className="success-icon">🚕</div>
            <h2>Cab Booked!</h2>
            <p><strong>{form.pickupLocation}</strong> → <strong>{form.dropLocation}</strong></p>
            <p className="success-ref">Booking ID: <strong>#CAB{Math.random().toString(36).slice(2,8).toUpperCase()}</strong></p>
            <div className="success-actions">
              <Link to="/bookings" className="btn-secondary">View My Bookings</Link>
              <Link to="/" className="btn-outline">Back to Home</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> › <span>Cab Booking</span>
      </div>

      <div className="booking-layout">
        <div className="booking-card card">
          <div className="booking-header">
            <span className="booking-header-icon">🚕</span>
            <div>
              <h2 className="booking-title">Book a Cab</h2>
              <p className="booking-subtitle">Safe, reliable rides at your doorstep</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input name="customerName" placeholder="Full name" onChange={handleChange} required />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Pickup Location</label>
                <input name="pickupLocation" placeholder="📍 Enter pickup" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Drop Location</label>
                <input name="dropLocation" placeholder="📍 Enter destination" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Select Cab Type</label>
              <div className="cab-type-grid">
                {cabTypes.map(c => (
                  <div
                    key={c.id}
                    className={`cab-type-card ${form.cabType === c.id ? "selected" : ""}`}
                    onClick={() => setForm({ ...form, cabType: c.id })}
                  >
                    <span className="cab-icon">{c.icon}</span>
                    <span className="cab-label">{c.label}</span>
                    <span className="cab-desc">{c.desc}</span>
                    <span className="cab-price">{c.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="date" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" name="time" onChange={handleChange} required />
              </div>
            </div>

            <button type="submit" className="btn-primary submit-btn" disabled={loading}>
              {loading ? "Booking..." : "🚕 Book Cab Now"}
            </button>
          </form>
        </div>

        <div className="booking-sidebar">
          <div className="card sidebar-card">
            <h3>🎉 Offers</h3>
            <div className="offer-pill">RIDE50 → ₹50 off first ride</div>
            <div className="offer-pill">CAB20 → 20% weekend discount</div>
          </div>
          <div className="card sidebar-card">
            <h3>ℹ️ Info</h3>
            <ul className="info-list">
              <li>✔ Verified & trained drivers</li>
              <li>✔ Real-time GPS tracking</li>
              <li>✔ Free cancellation (10 min)</li>
              <li>✔ 24/7 availability</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CabBooking;
