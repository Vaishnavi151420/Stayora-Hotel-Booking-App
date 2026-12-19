import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./checkoutCom.css";

export default function CheckoutCom() {
  const navigate = useNavigate();

  // Get cart items from localStorage
  const [cart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // Guest information
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    payment: "UPI",
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Handle input changes
  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  // Calculate nights (same as Cart page)
  function getNights(e) {
    if (!e.Checkin || !e.Checkout) return 1;

    const checkin = new Date(e.Checkin);
    const checkout = new Date(e.Checkout);

    return Math.max(
      1,
      Math.round((checkout - checkin) / (1000 * 60 * 60 * 24)),
    );
  }

  // Calculate subtotal (same as Cart page)
  const subtotal = cart.reduce(
    (total, e) =>
      total +
      Number(e.price.replace(/[₹,]/g, "")) * (e.quantity || 1) * getNights(e),
    0,
  );

  // Calculate tax and total
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  // Total rooms
  const totalRooms = cart.reduce((sum, e) => sum + (e.quantity || 1), 0);

  // Handle booking
  function handleSubmit(event) {
    event.preventDefault();

    const booking = {
      customer: formData,
      hotels: cart,
      subtotal,
      tax,
      total,
      bookingDate: new Date().toISOString(),
    };

    // Save booking details
    localStorage.setItem("lastBooking", JSON.stringify(booking));

    // Clear cart after booking
    localStorage.removeItem("cart");

    setBookingConfirmed(true);
  }

  // Empty cart
  if (cart.length === 0 && !bookingConfirmed) {
    return (
      <div className="container checkout-container text-center py-5">
        <h3>Your cart is empty!</h3>
        <p className="text-muted">Add a hotel before proceeding to checkout.</p>

        <button className="btn checkout-btn" onClick={() => navigate("/")}>
          Explore Hotels
        </button>
      </div>
    );
  }

  // Booking success
  if (bookingConfirmed) {
    return (
      <div className="container checkout-container">
        <div className="success-card text-center shadow-sm">
          <div className="success-icon">✓</div>

          <h2>Booking Confirmed!</h2>

          <p>
            Thank you, {formData.name}! Your booking has been placed
            successfully.
          </p>

          <h4 className="success-total">₹{total.toLocaleString("en-IN")}</h4>

          <button
            className="btn checkout-btn mt-3"
            onClick={() => navigate("/")}
          >
            Explore More Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-container my-5">
      <h2 className="checkout-title">Checkout</h2>

      <p className="text-muted mb-4">
        Complete your details to confirm your hotel booking.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* LEFT SIDE - GUEST DETAILS */}
          <div className="col-lg-7">
            <div className="checkout-card shadow-sm">
              <h4>Guest Information</h4>

              <div className="mb-3">
                <label className="form-label">Full Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Phone Number</label>

                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  placeholder="Enter 10 digit phone number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <hr />

              {/* BOOKING DETAILS */}
              <h4 className="mt-4">Your Stay Details</h4>

              {cart.map((e) => (
                <div className="stay-details mb-3" key={e.id}>
                  <h6>{e.name}</h6>

                  <p>{e.hotelName}</p>
                  <p>{e.location}</p>

                  <div className="stay-info">
                    <span>Check-in</span>
                    <strong>{e.Checkin}</strong>
                  </div>

                  <div className="stay-info">
                    <span>Check-out</span>
                    <strong>{e.Checkout}</strong>
                  </div>

                  <div className="stay-info">
                    <span>Number of nights</span>
                    <strong>{getNights(e)}</strong>
                  </div>

                  <div className="stay-info">
                    <span>Rooms</span>
                    <strong>{e.quantity || 1}</strong>
                  </div>

                  <div className="stay-info">
                    <span>Guests per room (as listed)</span>
                    <strong>{e.guests}</strong>
                  </div>
                </div>
              ))}

              <hr />

              {/* PAYMENT METHOD */}
              <h4 className="mt-4">Payment Method</h4>

              {["UPI", "Credit / Debit Card", "Pay at Hotel"].map((method) => (
                <div className="form-check mb-3" key={method}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value={method}
                    checked={formData.payment === method}
                    onChange={handleChange}
                  />

                  <label className="form-check-label">{method}</label>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <div className="col-lg-5">
            <div className="checkout-card1 summary-card shadow-sm">
              <h4>Booking Summary</h4>

              {cart.map((e) => (
                <div className="summary-hotel mb-3" key={e.id}>
                  <img src={e.img} alt={e.name} />

                  <div>
                    <h6>{e.name}</h6>
                    <p>{e.location}</p>
                    <small>
                      {e.quantity || 1} Room(s) · {getNights(e)} Night(s)
                    </small>
                  </div>
                </div>
              ))}

              <hr />

              <div className="summary-row">
                <span>Total Rooms</span>
                <span>{totalRooms}</span>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>₹{tax.toLocaleString("en-IN")}</span>
              </div>

              <hr />

              <div className="summary-row total-row">
                <h5>Total Amount</h5>
                <h5>₹{total.toLocaleString("en-IN")}</h5>
              </div>

              <button type="submit" className="btn checkout-btn w-100 mt-3">
                Confirm Booking
              </button>

              <p className="text-muted text-center mt-3 mb-0">
                Thank you for choosing Stayora!
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
