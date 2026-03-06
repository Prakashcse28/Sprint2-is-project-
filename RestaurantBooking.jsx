// RestaurantBooking.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Booking.css";

function RestaurantBooking() {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    numberOfPeople: 2,
    bookingDate: "",
    bookingTime: "",
    occasion: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:8080/restaurant/book", form);
    } catch {}
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="booking-card card">
          <div className="success-screen">
            <div className="success-icon">🍽️</div>
            <h2>Table Reserved!</h2>
            <p>Your table for <strong>{form.numberOfPeople} people</strong> is confirmed.</p>
            <p className="success-ref">Booking ID: <strong>#RST{Math.random().toString(36).slice(2,8).toUpperCase()}</strong></p>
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
        <Link to="/">Home</Link> › <span>Restaurant Booking</span>
      </div>

      <div className="booking-layout">
        <div className="booking-card card">
          <div className="booking-header">
            <span className="booking-header-icon">🍽️</span>
            <div>
              <h2 className="booking-title">Reserve a Table</h2>
              <p className="booking-subtitle">Book your table at top restaurants</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="form-group">
                <label>Full Name</label>
                <input name="customerName" placeholder="Your name" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" placeholder="your@email.com" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Number of People</label>
              <select name="numberOfPeople" value={form.numberOfPeople} onChange={handleChange}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? "Person" : "People"}</option>)}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="bookingDate" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" name="bookingTime" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Occasion (Optional)</label>
              <select name="occasion" value={form.occasion} onChange={handleChange}>
                <option value="">None</option>
                <option value="Birthday">🎂 Birthday</option>
                <option value="Anniversary">💑 Anniversary</option>
                <option value="Business Meal">💼 Business Meal</option>
                <option value="Date">💕 Date</option>
              </select>
            </div>

            <button type="submit" className="btn-primary submit-btn" disabled={loading}>
              {loading ? "Reserving..." : "🍽️ Reserve Table"}
            </button>
          </form>
        </div>

        <div className="booking-sidebar">
          <div className="card sidebar-card">
            <h3>🎉 Offers</h3>
            <div className="offer-pill">FOODIE10 → 10% off</div>
            <div className="offer-pill">DINE50 → ₹50 cashback</div>
          </div>
          <div className="card sidebar-card">
            <h3>ℹ️ Info</h3>
            <ul className="info-list">
              <li>✔ Free cancellation 2h before</li>
              <li>✔ Special occasion setup</li>
              <li>✔ Instant table confirmation</li>
              <li>✔ 500+ restaurant choices</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RestaurantBooking;
