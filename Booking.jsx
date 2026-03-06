import { useState, useEffect } from "react";

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const INITIAL_CABS = [
  { id: 1, name: "Swift Dzire", type: "Sedan", price: 12, seats: 4, image: "🚕", available: true, driver: "Rajan Kumar", rating: 4.8 },
  { id: 2, name: "Toyota Innova", type: "SUV", price: 18, seats: 7, image: "🚙", available: true, driver: "Suresh P", rating: 4.9 },
  { id: 3, name: "Honda City", type: "Premium", price: 22, seats: 4, image: "🚗", available: false, driver: "Amit S", rating: 4.7 },
  { id: 4, name: "Tempo Traveller", type: "Van", price: 30, seats: 12, image: "🚐", available: true, driver: "Prakash N", rating: 4.6 },
];
const INITIAL_RESTAURANTS = [
  { id: 1, name: "Spice Garden", cuisine: "Indian", price: 350, rating: 4.5, image: "🍛", available: true, time: "30 min", address: "MG Road, Coimbatore" },
  { id: 2, name: "The Pizza Hub", cuisine: "Italian", price: 450, rating: 4.3, image: "🍕", available: true, time: "25 min", address: "RS Puram, Coimbatore" },
  { id: 3, name: "Dragon Palace", cuisine: "Chinese", price: 300, rating: 4.6, image: "🍜", available: true, time: "40 min", address: "Gandhipuram, Coimbatore" },
  { id: 4, name: "Burger Barn", cuisine: "Fast Food", price: 180, rating: 4.2, image: "🍔", available: false, time: "20 min", address: "Peelamedu, Coimbatore" },
];
const INITIAL_HOMES = [
  { id: 1, name: "Luxury Villa", type: "Villa", price: 5000, rooms: 4, image: "🏡", available: true, location: "Saibaba Colony", rating: 4.9 },
  { id: 2, name: "Cozy Apartment", type: "Apartment", price: 1800, rooms: 2, image: "🏢", available: true, location: "RS Puram", rating: 4.6 },
  { id: 3, name: "Studio Flat", type: "Studio", price: 1200, rooms: 1, image: "🏠", available: true, location: "Peelamedu", rating: 4.4 },
  { id: 4, name: "Heritage Bungalow", type: "Bungalow", price: 8000, rooms: 6, image: "🏘️", available: false, location: "Race Course", rating: 5.0 },
];
const INITIAL_ROOMS = [
  { id: 1, name: "Deluxe King Room", hotel: "Grand Palace", price: 3500, type: "Deluxe", image: "🛏️", available: true, amenities: ["AC", "WiFi", "TV"], rating: 4.8 },
  { id: 2, name: "Standard Twin", hotel: "City Inn", price: 1500, type: "Standard", image: "🛌", available: true, amenities: ["AC", "WiFi"], rating: 4.3 },
  { id: 3, name: "Presidential Suite", hotel: "The Crown", price: 12000, type: "Suite", image: "🏨", available: true, amenities: ["AC", "WiFi", "Jacuzzi", "Butler"], rating: 5.0 },
  { id: 4, name: "Economy Single", hotel: "Budget Stay", price: 800, type: "Economy", image: "🏩", available: false, amenities: ["Fan", "WiFi"], rating: 4.0 },
];
const ADMIN_CREDENTIALS = { email: "admin@bookease.com", password: "admin123" };

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Nunito',sans-serif;background:#f0f4ff;}
  :root{
    --primary:#2563eb;--primary-dark:#1d4ed8;--secondary:#f97316;
    --success:#22c55e;--danger:#ef4444;--bg:#f0f4ff;--card:#ffffff;
    --text:#1e293b;--muted:#64748b;--border:#e2e8f0;
    --gradient:linear-gradient(135deg,#2563eb,#7c3aed);
  }
  .app{min-height:100vh;background:var(--bg);}
  /* NAV */
  .nav{background:var(--gradient);padding:0 20px;display:flex;align-items:center;justify-content:space-between;height:64px;position:sticky;top:0;z-index:100;box-shadow:0 4px 20px rgba(37,99,235,.3);}
  .nav-logo{color:#fff;font-size:1.6rem;font-weight:900;letter-spacing:-1px;cursor:pointer;display:flex;align-items:center;gap:6px;}
  .nav-links{display:flex;gap:4px;align-items:center;}
  .nav-btn{background:rgba(255,255,255,.15);border:none;color:#fff;padding:7px 14px;border-radius:20px;cursor:pointer;font-family:'Nunito',sans-serif;font-weight:700;font-size:.85rem;transition:all .2s;}
  .nav-btn:hover{background:rgba(255,255,255,.3);}
  .nav-btn.active{background:#fff;color:var(--primary);}
  .nav-user{display:flex;align-items:center;gap:8px;color:#fff;font-weight:700;}
  .avatar{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:1rem;}
  /* HERO */
  .hero{background:var(--gradient);padding:60px 20px 80px;text-align:center;position:relative;overflow:hidden;}
  .hero::before{content:'';position:absolute;top:-50px;right:-80px;width:300px;height:300px;background:rgba(255,255,255,.05);border-radius:50%;}
  .hero h1{color:#fff;font-size:2.8rem;font-weight:900;margin-bottom:12px;line-height:1.2;}
  .hero p{color:rgba(255,255,255,.85);font-size:1.1rem;margin-bottom:32px;}
  .hero-search{display:flex;max-width:560px;margin:0 auto;background:#fff;border-radius:50px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.2);}
  .hero-search input{flex:1;border:none;padding:16px 22px;font-family:'Nunito',sans-serif;font-size:1rem;outline:none;}
  .hero-search button{background:var(--secondary);border:none;color:#fff;padding:16px 28px;font-weight:800;cursor:pointer;font-family:'Nunito',sans-serif;font-size:1rem;}
  /* CATS */
  .cats{display:flex;gap:16px;justify-content:center;padding:32px 20px;flex-wrap:wrap;}
  .cat-card{background:#fff;border-radius:20px;padding:22px 28px;cursor:pointer;text-align:center;transition:all .25s;box-shadow:0 2px 12px rgba(0,0,0,.07);min-width:120px;border:2px solid transparent;}
  .cat-card:hover,.cat-card.active{border-color:var(--primary);transform:translateY(-4px);box-shadow:0 8px 24px rgba(37,99,235,.2);}
  .cat-card.active{background:#eff6ff;}
  .cat-icon{font-size:2.2rem;margin-bottom:8px;}
  .cat-label{font-weight:800;font-size:.9rem;color:var(--text);}
  /* SECTION */
  .section{padding:12px 20px 40px;max-width:1200px;margin:0 auto;}
  .section-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;}
  .section-title{font-size:1.5rem;font-weight:900;color:var(--text);}
  .badge{background:var(--primary);color:#fff;border-radius:20px;padding:4px 14px;font-size:.8rem;font-weight:700;}
  /* GRID */
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:20px;}
  .card{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 2px 16px rgba(0,0,0,.07);transition:all .25s;border:2px solid transparent;}
  .card:hover{transform:translateY(-6px);box-shadow:0 12px 32px rgba(37,99,235,.15);border-color:var(--primary);}
  .card-img{height:140px;display:flex;align-items:center;justify-content:center;font-size:4rem;background:linear-gradient(135deg,#eff6ff,#f0f9ff);}
  .card-body{padding:16px;}
  .card-title{font-weight:800;font-size:1.05rem;color:var(--text);margin-bottom:4px;}
  .card-sub{color:var(--muted);font-size:.85rem;margin-bottom:10px;}
  .card-footer{display:flex;justify-content:space-between;align-items:center;margin-top:12px;}
  .price{font-size:1.2rem;font-weight:900;color:var(--primary);}
  .price span{font-size:.75rem;color:var(--muted);font-weight:600;}
  .stars{color:#f59e0b;font-size:.85rem;}
  .avail{display:inline-block;padding:3px 10px;border-radius:20px;font-size:.75rem;font-weight:700;}
  .avail.yes{background:#dcfce7;color:#16a34a;}
  .avail.no{background:#fee2e2;color:#dc2626;}
  .book-btn{background:var(--gradient);border:none;color:#fff;padding:9px 20px;border-radius:30px;cursor:pointer;font-weight:800;font-family:'Nunito',sans-serif;font-size:.9rem;transition:all .2s;}
  .book-btn:hover{transform:scale(1.05);box-shadow:0 4px 16px rgba(37,99,235,.4);}
  .book-btn:disabled{background:#e2e8f0;color:#94a3b8;cursor:not-allowed;transform:none;box-shadow:none;}
  /* MODAL */
  .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;}
  .modal{background:#fff;border-radius:24px;padding:32px;max-width:480px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.3);animation:pop .25s ease;}
  @keyframes pop{from{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}
  .modal h2{font-size:1.5rem;font-weight:900;margin-bottom:20px;color:var(--text);}
  .form-group{margin-bottom:16px;}
  .form-group label{display:block;font-weight:700;color:var(--text);margin-bottom:6px;font-size:.9rem;}
  .form-group input,.form-group select,.form-group textarea{width:100%;border:2px solid var(--border);border-radius:12px;padding:11px 14px;font-family:'Nunito',sans-serif;font-size:.95rem;outline:none;transition:border .2s;}
  .form-group input:focus,.form-group select:focus{border-color:var(--primary);}
  .modal-footer{display:flex;gap:12px;margin-top:24px;}
  .btn{padding:12px 24px;border-radius:30px;border:none;cursor:pointer;font-weight:800;font-family:'Nunito',sans-serif;font-size:.95rem;transition:all .2s;}
  .btn-primary{background:var(--gradient);color:#fff;flex:1;}
  .btn-primary:hover{box-shadow:0 6px 20px rgba(37,99,235,.4);}
  .btn-outline{background:#fff;border:2px solid var(--border);color:var(--muted);}
  .btn-outline:hover{border-color:var(--primary);color:var(--primary);}
  /* AUTH */
  .auth-page{min-height:100vh;background:var(--gradient);display:flex;align-items:center;justify-content:center;padding:20px;}
  .auth-card{background:#fff;border-radius:28px;padding:40px;max-width:440px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.25);}
  .auth-logo{text-align:center;font-size:2rem;font-weight:900;color:var(--primary);margin-bottom:8px;}
  .auth-sub{text-align:center;color:var(--muted);margin-bottom:28px;font-size:.95rem;}
  .auth-tab{display:flex;background:#f1f5f9;border-radius:12px;padding:4px;margin-bottom:24px;}
  .auth-tab button{flex:1;padding:9px;border:none;border-radius:8px;cursor:pointer;font-family:'Nunito',sans-serif;font-weight:700;font-size:.9rem;transition:all .2s;background:transparent;color:var(--muted);}
  .auth-tab button.active{background:#fff;color:var(--primary);box-shadow:0 2px 8px rgba(0,0,0,.1);}
  .divider{text-align:center;color:var(--muted);margin:16px 0;font-size:.85rem;}
  /* BOOKINGS */
  .booking-item{background:#fff;border-radius:16px;padding:18px 20px;margin-bottom:12px;box-shadow:0 2px 12px rgba(0,0,0,.06);display:flex;justify-content:space-between;align-items:center;}
  .booking-info h4{font-weight:800;color:var(--text);margin-bottom:4px;}
  .booking-info p{color:var(--muted);font-size:.85rem;}
  .status{padding:5px 14px;border-radius:20px;font-size:.8rem;font-weight:700;}
  .status.confirmed{background:#dcfce7;color:#16a34a;}
  .status.pending{background:#fef9c3;color:#ca8a04;}
  .status.cancelled{background:#fee2e2;color:#dc2626;}
  /* ADMIN */
  .admin-layout{display:flex;min-height:calc(100vh - 64px);}
  .admin-sidebar{width:220px;background:#1e293b;padding:20px 0;flex-shrink:0;}
  .admin-sidebar h3{color:#94a3b8;font-size:.75rem;font-weight:700;text-transform:uppercase;padding:0 20px 12px;letter-spacing:1px;}
  .sidebar-item{display:flex;align-items:center;gap:10px;padding:12px 20px;color:#cbd5e1;cursor:pointer;transition:all .2s;font-weight:700;font-size:.9rem;border-left:3px solid transparent;}
  .sidebar-item:hover,.sidebar-item.active{background:#334155;color:#fff;border-left-color:var(--primary);}
  .admin-content{flex:1;padding:28px;overflow:auto;}
  .admin-title{font-size:1.6rem;font-weight:900;color:var(--text);margin-bottom:24px;}
  .stats-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;margin-bottom:28px;}
  .stat-card{background:#fff;border-radius:20px;padding:22px;box-shadow:0 2px 12px rgba(0,0,0,.06);}
  .stat-card h3{font-size:2rem;font-weight:900;color:var(--primary);}
  .stat-card p{color:var(--muted);font-size:.85rem;margin-top:4px;font-weight:600;}
  .stat-icon{font-size:2rem;margin-bottom:8px;}
  .admin-table{width:100%;border-collapse:collapse;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.06);}
  .admin-table th{background:#f8fafc;padding:14px 16px;text-align:left;font-weight:800;color:var(--muted);font-size:.85rem;text-transform:uppercase;letter-spacing:.5px;}
  .admin-table td{padding:14px 16px;border-top:1px solid var(--border);color:var(--text);font-size:.9rem;}
  .admin-table tr:hover td{background:#f8fafc;}
  .action-btn{padding:5px 14px;border-radius:20px;border:none;cursor:pointer;font-weight:700;font-size:.8rem;font-family:'Nunito',sans-serif;margin-right:6px;transition:all .2s;}
  .action-btn.edit{background:#eff6ff;color:var(--primary);}
  .action-btn.edit:hover{background:var(--primary);color:#fff;}
  .action-btn.del{background:#fee2e2;color:var(--danger);}
  .action-btn.del:hover{background:var(--danger);color:#fff;}
  .action-btn.toggle{background:#f0fdf4;color:#16a34a;}
  .action-btn.toggle:hover{background:#16a34a;color:#fff;}
  /* TOAST */
  .toast{position:fixed;bottom:24px;right:24px;background:#1e293b;color:#fff;padding:14px 22px;border-radius:14px;z-index:999;font-weight:700;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.3);animation:slideIn .3s ease;}
  @keyframes slideIn{from{transform:translateX(100px);opacity:0}to{transform:translateX(0);opacity:1}}
  .empty{text-align:center;padding:60px 20px;color:var(--muted);}
  .empty-icon{font-size:4rem;margin-bottom:16px;}
  .tag{display:inline-block;background:#eff6ff;color:var(--primary);border-radius:6px;padding:2px 8px;font-size:.75rem;font-weight:700;margin-right:4px;}
  @media(max-width:768px){
    .hero h1{font-size:2rem;}
    .cats{gap:10px;}
    .cat-card{min-width:90px;padding:16px 16px;}
    .admin-sidebar{display:none;}
    .nav-links{gap:2px;}
    .nav-btn{padding:6px 10px;font-size:.75rem;}
  }
`;

// ─── TOAST ────────────────────────────────────────────────────────────────────
function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return <div className="toast">✅ {msg}</div>;
}

// ─── STAR RATING ──────────────────────────────────────────────────────────────
function Stars({ r }) {
  return <div className="stars">{"★".repeat(Math.floor(r))}{"☆".repeat(5 - Math.floor(r))} <span style={{ color: "#64748b" }}>{r}</span></div>;
}

// ─── BOOKING MODAL ────────────────────────────────────────────────────────────
function BookModal({ item, type, user, onClose, onConfirm }) {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const submit = () => {
    if (!date) return alert("Please select a date!");
    onConfirm({ item, type, date, guests, note, user: user.name, status: "confirmed", id: Date.now() });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>📋 Book {item.name}</h2>
        <div className="form-group">
          <label>📅 Date</label>
          <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="form-group">
          <label>👥 Guests / Quantity</label>
          <select value={guests} onChange={e => setGuests(+e.target.value)}>
            {[1, 2, 3, 4, 5, 6].map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>📝 Special Note (optional)</label>
          <textarea rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="Any special requests..." style={{ resize: "none" }} />
        </div>
        <div style={{ background: "#eff6ff", borderRadius: 12, padding: "12px 16px", marginTop: 8 }}>
          <p style={{ fontWeight: 800, color: "#1e293b" }}>💰 Estimated: ₹{(item.price * guests).toLocaleString()}</p>
          <p style={{ color: "#64748b", fontSize: ".85rem" }}>₹{item.price} × {guests} guest(s)</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Confirm Booking 🎉</button>
        </div>
      </div>
    </div>
  );
}

// ─── LISTING CARD ─────────────────────────────────────────────────────────────
function ListCard({ item, type, onBook }) {
  const sub = {
    cab: `${item.type} • ${item.seats} seats • ${item.driver}`,
    restaurant: `${item.cuisine} • ${item.time} • ${item.address}`,
    home: `${item.type} • ${item.rooms} rooms • ${item.location}`,
    room: `${item.hotel} • ${item.type} • ${item.amenities?.join(", ")}`,
  }[type];

  const priceLabel = { cab: "/km", restaurant: "/table", home: "/night", room: "/night" }[type];

  return (
    <div className="card">
      <div className="card-img">{item.image}</div>
      <div className="card-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <h3 className="card-title">{item.name}</h3>
          <span className={`avail ${item.available ? "yes" : "no"}`}>{item.available ? "Available" : "Booked"}</span>
        </div>
        <p className="card-sub">{sub}</p>
        <Stars r={item.rating} />
        <div className="card-footer">
          <div>
            <div className="price">₹{item.price}<span>{priceLabel}</span></div>
          </div>
          <button className="book-btn" disabled={!item.available} onClick={() => onBook(item)}>
            {item.available ? "Book Now" : "Unavailable"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ user, bookings, cabs, restaurants, homes, rooms, onBook, setPage }) {
  const [activeTab, setActiveTab] = useState("cab");
  const [search, setSearch] = useState("");

  const datasets = { cab: cabs, restaurant: restaurants, home: homes, room: rooms };
  const filtered = datasets[activeTab].filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [
    { id: "cab", label: "Cab", icon: "🚕" },
    { id: "restaurant", label: "Restaurant", icon: "🍽️" },
    { id: "home", label: "Home Stay", icon: "🏡" },
    { id: "room", label: "Room", icon: "🛏️" },
  ];

  return (
    <div>
      <div className="hero">
        <h1>🌟 Book Everything,<br />All in One Place</h1>
        <p>Cab rides, dining, stays & rooms — instant booking at your fingertips</p>
        <div className="hero-search">
          <input
            placeholder="Search cabs, restaurants, homes, rooms..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button>🔍 Search</button>
        </div>
      </div>

      <div className="cats">
        {categories.map(c => (
          <div key={c.id} className={`cat-card ${activeTab === c.id ? "active" : ""}`} onClick={() => setActiveTab(c.id)}>
            <div className="cat-icon">{c.icon}</div>
            <div className="cat-label">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <div className="section-header">
          <h2 className="section-title">
            {categories.find(c => c.id === activeTab)?.icon} Available {categories.find(c => c.id === activeTab)?.label}s
          </h2>
          <span className="badge">{filtered.length} found</span>
        </div>
        {filtered.length === 0 ? (
          <div className="empty"><div className="empty-icon">🔍</div><p>No results found</p></div>
        ) : (
          <div className="grid">
            {filtered.map(item => (
              <ListCard key={item.id} item={item} type={activeTab} onBook={i => onBook(i, activeTab)} />
            ))}
          </div>
        )}
      </div>

      {/* Recent bookings strip */}
      {bookings.filter(b => b.user === user?.name).length > 0 && (
        <div className="section">
          <div className="section-header">
            <h2 className="section-title">📦 My Recent Bookings</h2>
            <button className="book-btn" onClick={() => setPage("bookings")} style={{ fontSize: ".85rem", padding: "8px 16px" }}>View All</button>
          </div>
          {bookings.filter(b => b.user === user?.name).slice(-3).reverse().map(b => (
            <div key={b.id} className="booking-item">
              <div className="booking-info">
                <h4>{b.item.name} <span className="tag">{b.type}</span></h4>
                <p>📅 {b.date} • 👥 {b.guests} guest(s) • ₹{(b.item.price * b.guests).toLocaleString()}</p>
              </div>
              <span className={`status ${b.status}`}>{b.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── BOOKINGS PAGE ────────────────────────────────────────────────────────────
function BookingsPage({ bookings, user, onCancel }) {
  const myBookings = bookings.filter(b => b.user === user?.name);
  return (
    <div className="section">
      <h2 className="section-title" style={{ marginBottom: 20 }}>📦 My Bookings</h2>
      {myBookings.length === 0 ? (
        <div className="empty"><div className="empty-icon">📭</div><p>No bookings yet. Start booking!</p></div>
      ) : (
        myBookings.reverse().map(b => (
          <div key={b.id} className="booking-item">
            <div className="booking-info">
              <h4>{b.item.name} <span className="tag">{b.type}</span></h4>
              <p>📅 {b.date} • 👥 {b.guests} guest(s) • ₹{(b.item.price * b.guests).toLocaleString()}</p>
              {b.note && <p style={{ color: "#94a3b8", fontSize: ".8rem" }}>📝 {b.note}</p>}
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
              <span className={`status ${b.status}`}>{b.status}</span>
              {b.status !== "cancelled" && (
                <button className="action-btn del" onClick={() => onCancel(b.id)}>Cancel</button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ onLogin, users, onRegister }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [err, setErr] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    setErr("");
    if (tab === "login") {
      if (form.email === ADMIN_CREDENTIALS.email && form.password === ADMIN_CREDENTIALS.password) {
        return onLogin({ name: "Admin", email: form.email, role: "admin" });
      }
      const u = users.find(u => u.email === form.email && u.password === form.password);
      if (!u) return setErr("Invalid email or password!");
      onLogin(u);
    } else {
      if (!form.name || !form.email || !form.password) return setErr("All fields required!");
      if (users.find(u => u.email === form.email)) return setErr("Email already registered!");
      onRegister({ ...form, role: "user", id: Date.now() });
      onLogin({ ...form, role: "user" });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🌟 BookEase</div>
        <p className="auth-sub">Your one-stop booking platform</p>
        <div className="auth-tab">
          <button className={tab === "login" ? "active" : ""} onClick={() => { setTab("login"); setErr(""); }}>Login</button>
          <button className={tab === "register" ? "active" : ""} onClick={() => { setTab("register"); setErr(""); }}>Register</button>
        </div>
        {tab === "register" && (
          <div className="form-group">
            <label>Full Name</label>
            <input placeholder="Your name" value={form.name} onChange={e => set("name", e.target.value)} />
          </div>
        )}
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" placeholder="you@email.com" value={form.email} onChange={e => set("email", e.target.value)} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} />
        </div>
        {tab === "register" && (
          <div className="form-group">
            <label>Phone</label>
            <input placeholder="+91 9876543210" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </div>
        )}
        {err && <p style={{ color: "#ef4444", fontWeight: 700, marginBottom: 12, fontSize: ".9rem" }}>⚠️ {err}</p>}
        <button className="btn btn-primary" style={{ width: "100%" }} onClick={submit}>
          {tab === "login" ? "🚀 Login" : "✨ Create Account"}
        </button>
        <div className="divider">— Admin: admin@bookease.com / admin123 —</div>
      </div>
    </div>
  );
}

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
function AdminPanel({ cabs, restaurants, homes, rooms, bookings, users, onUpdate, onDelete, onToggle }) {
  const [active, setActive] = useState("dashboard");
  const [editModal, setEditModal] = useState(null);

  const totalRevenue = bookings.filter(b => b.status === "confirmed")
    .reduce((s, b) => s + b.item.price * b.guests, 0);

  const sideItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "cabs", icon: "🚕", label: "Cabs" },
    { id: "restaurants", icon: "🍽️", label: "Restaurants" },
    { id: "homes", icon: "🏡", label: "Homes" },
    { id: "rooms", icon: "🛏️", label: "Rooms" },
    { id: "bookings", icon: "📦", label: "All Bookings" },
    { id: "users", icon: "👥", label: "Users" },
  ];

  const renderTable = (data, type) => (
    <table className="admin-table">
      <thead>
        <tr>
          <th>#</th><th>Name</th><th>Price</th><th>Rating</th><th>Status</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, i) => (
          <tr key={item.id}>
            <td>{i + 1}</td>
            <td><strong>{item.name}</strong></td>
            <td>₹{item.price}</td>
            <td>⭐ {item.rating}</td>
            <td><span className={`avail ${item.available ? "yes" : "no"}`}>{item.available ? "Available" : "Unavailable"}</span></td>
            <td>
              <button className="action-btn toggle" onClick={() => onToggle(type, item.id)}>
                {item.available ? "Disable" : "Enable"}
              </button>
              <button className="action-btn edit" onClick={() => setEditModal({ item, type })}>Edit</button>
              <button className="action-btn del" onClick={() => onDelete(type, item.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div className="admin-layout">
      <style>{`
        .admin-layout { min-height: calc(100vh - 64px); }
      `}</style>
      <div className="admin-sidebar">
        <h3>Admin Panel</h3>
        {sideItems.map(s => (
          <div key={s.id} className={`sidebar-item ${active === s.id ? "active" : ""}`} onClick={() => setActive(s.id)}>
            {s.icon} {s.label}
          </div>
        ))}
      </div>
      <div className="admin-content">
        {active === "dashboard" && (
          <>
            <h2 className="admin-title">📊 Dashboard Overview</h2>
            <div className="stats-grid">
              {[
                { icon: "🚕", label: "Total Cabs", val: cabs.length },
                { icon: "🍽️", label: "Restaurants", val: restaurants.length },
                { icon: "🏡", label: "Homes", val: homes.length },
                { icon: "🛏️", label: "Rooms", val: rooms.length },
                { icon: "📦", label: "Total Bookings", val: bookings.length },
                { icon: "👥", label: "Registered Users", val: users.length },
                { icon: "✅", label: "Confirmed", val: bookings.filter(b => b.status === "confirmed").length },
                { icon: "💰", label: "Revenue (₹)", val: totalRevenue.toLocaleString() },
              ].map((s, i) => (
                <div key={i} className="stat-card">
                  <div className="stat-icon">{s.icon}</div>
                  <h3>{s.val}</h3>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
            <h3 style={{ fontWeight: 800, marginBottom: 14, color: "#1e293b" }}>Recent Bookings</h3>
            <table className="admin-table">
              <thead><tr><th>User</th><th>Item</th><th>Type</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {bookings.slice(-8).reverse().map(b => (
                  <tr key={b.id}>
                    <td>{b.user}</td>
                    <td>{b.item.name}</td>
                    <td><span className="tag">{b.type}</span></td>
                    <td>{b.date}</td>
                    <td>₹{(b.item.price * b.guests).toLocaleString()}</td>
                    <td><span className={`status ${b.status}`}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {active === "cabs" && <><h2 className="admin-title">🚕 Manage Cabs</h2>{renderTable(cabs, "cab")}</>}
        {active === "restaurants" && <><h2 className="admin-title">🍽️ Manage Restaurants</h2>{renderTable(restaurants, "restaurant")}</>}
        {active === "homes" && <><h2 className="admin-title">🏡 Manage Homes</h2>{renderTable(homes, "home")}</>}
        {active === "rooms" && <><h2 className="admin-title">🛏️ Manage Rooms</h2>{renderTable(rooms, "room")}</>}
        {active === "bookings" && (
          <>
            <h2 className="admin-title">📦 All Bookings</h2>
            <table className="admin-table">
              <thead><tr><th>#</th><th>User</th><th>Item</th><th>Type</th><th>Date</th><th>Guests</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={b.id}>
                    <td>{i + 1}</td>
                    <td>{b.user}</td>
                    <td>{b.item.name}</td>
                    <td><span className="tag">{b.type}</span></td>
                    <td>{b.date}</td>
                    <td>{b.guests}</td>
                    <td>₹{(b.item.price * b.guests).toLocaleString()}</td>
                    <td><span className={`status ${b.status}`}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {active === "users" && (
          <>
            <h2 className="admin-title">👥 Registered Users</h2>
            <table className="admin-table">
              <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Bookings</th><th>Role</th></tr></thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.id}>
                    <td>{i + 1}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.phone || "—"}</td>
                    <td>{bookings.filter(b => b.user === u.name).length}</td>
                    <td><span className={`status ${u.role === "admin" ? "confirmed" : "pending"}`}>{u.role || "user"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>

      {editModal && (
        <EditModal
          item={editModal.item}
          type={editModal.type}
          onClose={() => setEditModal(null)}
          onSave={(updated) => { onUpdate(editModal.type, updated); setEditModal(null); }}
        />
      )}
    </div>
  );
}

// ─── EDIT MODAL ───────────────────────────────────────────────────────────────
function EditModal({ item, type, onClose, onSave }) {
  const [form, setForm] = useState({ ...item });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>✏️ Edit {item.name}</h2>
        <div className="form-group"><label>Name</label><input value={form.name} onChange={e => set("name", e.target.value)} /></div>
        <div className="form-group"><label>Price (₹)</label><input type="number" value={form.price} onChange={e => set("price", +e.target.value)} /></div>
        <div className="form-group"><label>Rating</label><input type="number" step=".1" min="1" max="5" value={form.rating} onChange={e => set("rating", +e.target.value)} /></div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([{ id: 1, name: "Demo User", email: "demo@test.com", password: "demo123", phone: "9876543210", role: "user" }]);
  const [cabs, setCabs] = useState(INITIAL_CABS);
  const [restaurants, setRestaurants] = useState(INITIAL_RESTAURANTS);
  const [homes, setHomes] = useState(INITIAL_HOMES);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [bookModal, setBookModal] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); };

  const handleBook = (item, type) => {
    if (!user) return setPage("auth");
    setBookModal({ item, type });
  };

  const confirmBooking = (booking) => {
    setBookings(prev => [...prev, booking]);
    showToast(`${booking.item.name} booked successfully!`);
  };

  const cancelBooking = (id) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: "cancelled" } : b));
    showToast("Booking cancelled.");
  };

  const handleUpdate = (type, updated) => {
    const setters = { cab: setCabs, restaurant: setRestaurants, home: setHomes, room: setRooms };
    setters[type](prev => prev.map(i => i.id === updated.id ? updated : i));
    showToast("Item updated!");
  };

  const handleDelete = (type, id) => {
    if (!window.confirm("Delete this item?")) return;
    const setters = { cab: setCabs, restaurant: setRestaurants, home: setHomes, room: setRooms };
    setters[type](prev => prev.filter(i => i.id !== id));
    showToast("Item deleted.");
  };

  const handleToggle = (type, id) => {
    const setters = { cab: setCabs, restaurant: setRestaurants, home: setHomes, room: setRooms };
    setters[type](prev => prev.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  if (!user) return (
    <>
      <style>{styles}</style>
      <AuthPage onLogin={setUser} users={users} onRegister={u => setUsers(prev => [...prev, u])} />
    </>
  );

  const isAdmin = user.role === "admin";

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo" onClick={() => setPage("home")}>🌟 BookEase</div>
          <div className="nav-links">
            <button className={`nav-btn ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>🏠 Home</button>
            {!isAdmin && <button className={`nav-btn ${page === "bookings" ? "active" : ""}`} onClick={() => setPage("bookings")}>📦 Bookings</button>}
            {isAdmin && <button className={`nav-btn ${page === "admin" ? "active" : ""}`} onClick={() => setPage("admin")}>⚙️ Admin</button>}
          </div>
          <div className="nav-user">
            <div className="avatar">👤</div>
            <span style={{ fontSize: ".9rem" }}>{user.name}</span>
            <button className="nav-btn" onClick={() => setUser(null)}>Logout</button>
          </div>
        </nav>

        {/* PAGES */}
        {page === "home" && (
          <HomePage
            user={user} bookings={bookings} cabs={cabs} restaurants={restaurants}
            homes={homes} rooms={rooms} onBook={handleBook} setPage={setPage}
          />
        )}
        {page === "bookings" && <BookingsPage bookings={bookings} user={user} onCancel={cancelBooking} />}
        {page === "admin" && isAdmin && (
          <AdminPanel
            cabs={cabs} restaurants={restaurants} homes={homes} rooms={rooms}
            bookings={bookings} users={users}
            onUpdate={handleUpdate} onDelete={handleDelete} onToggle={handleToggle}
          />
        )}

        {/* BOOK MODAL */}
        {bookModal && (
          <BookModal
            item={bookModal.item} type={bookModal.type} user={user}
            onClose={() => setBookModal(null)} onConfirm={confirmBooking}
          />
        )}

        {/* TOAST */}
        {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
      </div>
    </>
  );
}
