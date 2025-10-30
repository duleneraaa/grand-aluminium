import React, { useEffect } from "react";
import "./App.css";

export default function App() {
  // Optional: ripple effect for buttons
  useEffect(() => {
    const buttons = document.querySelectorAll(".nav-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const circle = document.createElement("span");
        circle.className = "ripple";
        btn.appendChild(circle);
        const rect = btn.getBoundingClientRect();
        circle.style.left = `${e.clientX - rect.left}px`;
        circle.style.top = `${e.clientY - rect.top}px`;
        setTimeout(() => circle.remove(), 500);
      });
    });
  }, []);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">AluFab</div>
        <ul className="nav-links">
          <li><button className="nav-btn">Home</button></li>
          <li><button className="nav-btn">Services</button></li>
          <li><button className="nav-btn">Products</button></li>
          <li><button className="nav-btn">About Us</button></li>
          <li><button className="nav-btn">Contact</button></li>
        </ul>
        <button className="nav-btn nav-cta">Get Quote</button>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-text">
          <h1>Premium Aluminum Fabrication & Supply</h1>
          <p>High-quality aluminum solutions for residential, commercial, and industrial projects.</p>
          <button className="btn-hero">Explore Products</button>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1597764691960-abae93c256e7?auto=format&fit=crop&w=800&q=80"
            alt="Aluminum fabrication"
          />
        </div>
      </header>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="card">
            <h3>Custom Fabrication</h3>
            <p>Precision aluminum fabrication for windows, doors, and structural components.</p>
          </div>
          <div className="card">
            <h3>Aluminum Supply</h3>
            <p>We provide high-quality aluminum sheets, profiles, and accessories.</p>
          </div>
          <div className="card">
            <h3>Installation & Maintenance</h3>
            <p>Professional installation and maintenance services for all aluminum products.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 AluFab. All rights reserved.</p>
        <div className="social-icons">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
