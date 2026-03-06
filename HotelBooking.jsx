// HotelBooking.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Booking.css";

const roomTypes = ["Standard", "Deluxe", "Suite", "Presidential Suite"];

function HotelBooking() {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    roomType: "Standard",
    checkInDate: "",
    checkOutDate: "",
    guests: 1,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:8080/hotel/book", form);
    } catch {
      // demo mode: ignore backend errors
    }
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="booking-card card">
          <div className="success-screen">
            <div className="success-icon">✅</div>
            <h2>Hotel Booked Successfully!</h2>
            <p>Your reservation for <strong>{form.roomType}</strong> room is confirmed.</p>
            <p className="success-ref">Booking ID: <strong>#HTL{Math.random().toString(36).slice(2,8).toUpperCase()}</strong></p>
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
        <Link to="/">Home</Link> › <span>Hotel Booking</span>
      </div>

      <div className="booking-layout">
        {/* Form */}
        <div className="booking-card card">
          <div className="booking-header">
            <span className="booking-header-icon">🏨</span>
            <div>
              <h2 className="booking-title">Book a Hotel Room</h2>
              <p className="booking-subtitle">Fill in the details to confirm your reservation</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="form-group">
                <label>Full Name</label>
                <input name="customerName" placeholder="Enter your name" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="your@email.com" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Room Type</label>
              <select name="roomType" value={form.roomType} onChange={handleChange}>
                {roomTypes.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Check-In Date</label>
                <input type="date" name="checkInDate" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Check-Out Date</label>
                <input type="date" name="checkOutDate" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Number of Guests</label>
              <select name="guests" value={form.guests} onChange={handleChange}>
                {[1,2,3,4].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
              </select>
            </div>

            <button type="submit" className="btn-primary submit-btn" disabled={loading}>
              {loading ? "Booking..." : "🏨 Confirm Booking"}
            </button>
          </form>
        </div>

        {/* Sidebar */}
        <div className="booking-sidebar">
          <div className="card sidebar-card">
            <h3>🎉 Offers</h3>
            <div className="offer-pill">HOTEL20 → 20% off</div>
            <div className="offer-pill">STAY10 → ₹500 cashback</div>
          </div>
          <div className="card sidebar-card">
            <h3>ℹ️ Room Info</h3>
            <ul className="info-list">
              <li>✔ Free Wi-Fi included</li>
              <li>✔ Free Breakfast</li>
              <li>✔ Free Cancellation till 24h</li>
              <li>✔ Instant confirmation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelBooking;
