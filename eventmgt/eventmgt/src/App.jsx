import React from "react";
import "./App.css";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">🎉 Elite Events</a>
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
              <li className="nav-item"><a className="nav-link active" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero-section d-flex align-items-center text-white text-center" style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "90vh"
      }}>
        <div className="container">
          <h1 className="display-3 fw-bold">Welcome to Elite Events</h1>
          <p className="lead">Creating unforgettable experiences</p>
          <a href="#services" className="btn btn-warning btn-lg mt-3">Explore Services</a>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Our Services</h2>
          <div className="row g-4">
            <ServiceCard
              img="https://images.unsplash.com/photo-1589810264280-8a1a7b1bbacf"
              title="Wedding Planning"
              desc="Elegant and stress-free weddings tailored to your dreams."
              price="Starting from ₹50,000"
            />
            <ServiceCard
              img="https://images.unsplash.com/photo-1549924231-f129b911e442"
              title="Corporate Events"
              desc="Professional planning for meetings, seminars, and launches."
              price="Custom Pricing"
            />
            <ServiceCard
              img="https://images.unsplash.com/photo-1573164574392-030e0b7e1e48"
              title="Birthday Parties"
              desc="Fun, memorable celebrations for all ages and themes."
              price="Starting from ₹15,000"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">About Us</h2>
          <p className="text-center mx-auto w-75">
            Elite Events is your trusted partner in crafting exceptional events. From intimate
            gatherings to grand celebrations, we ensure every detail is flawlessly executed. Our team
            brings creativity, passion, and professionalism to every project.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Contact Us</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <form className="p-4 border rounded bg-light">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" placeholder="Your Name" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" placeholder="Your Email" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" rows="4" placeholder="Tell us about your event..."></textarea>
                </div>
                <button className="btn btn-dark w-100" type="submit">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">&copy; 2025 Elite Events. All Rights Reserved.</p>
      </footer>
    </>
  );
}

// ServiceCard Component
function ServiceCard({ img, title, desc, price }) {
  return (
    <div className="col-md-4">
      <div className="card h-100 shadow-sm">
        <img src={img} className="card-img-top" alt={title} />
        <div className="card-body text-center">
          <h5 className="card-title fw-bold">{title}</h5>
          <p className="card-text">{desc}</p>
          <p className="fw-bold text-success">{price}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
