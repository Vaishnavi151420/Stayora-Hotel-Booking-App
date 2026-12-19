import "./footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer mt-5">
      <div className="container py-5">
        <div className="row">
          {/* About */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h3 className="footer-logo">Stayora</h3>
            <p>
              Discover beautiful destinations and enjoy unforgettable
              experiences with us.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/hotel">Our Hotels</Link>
              </li>
              <li>
                <Link to="/">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Our Services</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/hotel">Room Booking</Link>
              </li>
              <li>
                <Link to="/">Restaurant</Link>
              </li>
              <li>
                <Link to="/">Swimming Pool</Link>
              </li>
              <li>
                <Link to="/">Events & Parties</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Contact Us</h5>
            <p>Email: info@stayora.com</p>
            <p>Phone: +91 987654321</p>
            <p>Location: Mumbai, India</p>
          </div>
        </div>

        <hr />

        <div className="footer-bottom text-center">
          <p className="mb-0">© 2026 Stayora. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
