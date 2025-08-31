import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Pages
function Home() {
  return (
    <div className="position-relative w-100">
      {/* Background Image */}
      <img
        src="/wave.png"
        alt="Coastal Wave"
        className="img-fluid w-100"
        style={{ objectFit: "cover", maxHeight: "80vh" }}
      />

      {/* Text Overlay */}
      <div
        className="position-absolute top-50 start-50 translate-middle text-center"
        style={{
          color: "black",
          background: "rgba(255,255,255,0.6)",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "90%",
        }}
      >
        <h2>Welcome to Coastal Threat Alert System</h2>
        <p>Monitoring coastal risks in real time to protect lives and ecosystems.</p>
      </div>
    </div>
  );
}


function Forecast() {
  return (
    <div className="text-center p-3">
      <h2 className="text-light">Forecast</h2>
      <iframe
        src="http://localhost:8501"
        style={{ width: "100%", height: "80vh", border: "none" }}
        title="Forecast App"
      />
    </div>
  );
}

function Safety() {
  return (
    <div className="text-center text-light p-5">
      <h2>Safety Guidelines</h2>
      <p>Safety tips and emergency procedures for coastal communities.</p>
    </div>
  );
}

function Information() {
  return (
    <div className="text-center text-light p-5">
       <h2>🌊 Why Coastal Alerts?</h2>
      <p>Coastal regions face risks like cyclones, strong winds, heavy rains, and rising sea levels. Early alerts save lives and protect livelihoods.</p>

      <h2>⚙ How It Works</h2>
      <p>Our system collects real-time weather data, analyzes risks, and sends instant alerts via WhatsApp to fishermen and coastal residents.</p>

🔔 Types of Alerts

<p>High Wind Alert 💨

Heavy Rain / Storm Alert ☔

Extreme Heat / Cold Alerts 🌡

Safe Fishing Conditions ✅</p>

<h2>🛟 Safety Tips</h2>
<p>Always check alerts before going to sea, wear protective gear, and carry life jackets.</p>
    </div>
  );
}

function News() {
  return (
    <div className="text-center text-light p-5">
      <h2>News & Alerts</h2>
      <p>Latest news and coastal threat updates.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="text-center text-light p-5">
      <h2>Contact Us</h2>
      <p>Email: prajapatidiya727@gmial.com</p>
        <p> Phone: +91 9974417017</p>
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <div className="bg-dark min-vh-100 d-flex flex-column">
        {/* Header */}
        <header className="bg-black text-light p-3 text-center">
          <h1 className="m-0" style={{ color: "#82C8E5" }}>
            Pearl – Coastal Threat Alert System
          </h1>
        </header>

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
  
  <span style={{ color: "#82C8E5", fontWeight: "bold" }}>
    <img
    src="/logo.png"
    alt="pearl logo"
    style={{ height: "80px", marginRight: "80px" }}
  /></span>
</Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
  <Link className="nav-link" to="/forecast">
    Forecast
  </Link>
</li>
                
                <li className="nav-item">
                  <Link className="nav-link" to="/information">
                    Information
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-grow-1 container p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/information" element={<Information />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-black text-light text-center p-3">
          <p>© 2025 pearl | Coastal Threat Alert System</p>
          <p>
            <Link to="/about" className="text-decoration-none" style={{ color: "#82C8E5" }}>
              About Us
            </Link>{" "}
            |{" "}
            <Link to="/contact" className="text-decoration-none" style={{ color: "#82C8E5" }}>
              Contact Us
            </Link>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
