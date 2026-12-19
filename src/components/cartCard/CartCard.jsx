import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cartCard.css";

export default function CartCard() {
  const navigate = useNavigate();

  // Get cart items from localStorage
  const [data, setData] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // Save cart items whenever data changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(data));
  }, [data]);

  // Calculate number of nights
  function getNights(e) {
    if (!e.Checkin || !e.Checkout) return 1;

    const checkin = new Date(e.Checkin);
    const checkout = new Date(e.Checkout);

    return Math.max(
      1,
      Math.round((checkout - checkin) / (1000 * 60 * 60 * 24)),
    );
  }

  // Update quantity
  function updateQuantity(id, value) {
    setData((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              quantity: Math.max(1, e.quantity + value),
            }
          : e,
      ),
    );
  }

  // Remove hotel
  function removeRoom(id) {
    setData((prev) => prev.filter((e) => e.id !== id));
  }

  // Calculate subtotal
  const subtotal = data.reduce(
    (total, e) =>
      total + Number(e.price.replace(/[₹,]/g, "")) * e.quantity * getNights(e),
    0,
  );

  // Calculate tax
  const tax = subtotal * 0.05;

  // Calculate total
  const total = subtotal + tax;

  // Total rooms
  const totalRooms = data.reduce((sum, e) => sum + e.quantity, 0);

  // Total nights
  const totalNights = data.reduce(
    (sum, e) => sum + getNights(e) * e.quantity,
    0,
  );

  return (
    <div className="cart-page container py-4 text-center mt-4">
      {data.length === 0 ? (
        <div className="text-center py-5">
          <h3>Your cart is empty!</h3>

          <p className="text-muted mt-2">
            You haven't added any hotels to your cart yet.
          </p>

          <button
            className="checkout-btn mt-3"
            onClick={() => navigate("/hotel")}
          >
            Explore Hotels
          </button>
        </div>
      ) : (
        /* CART WITH HOTELS */
        <div className="row g-4">
          {/* LEFT SIDE */}
          <div className="col-lg-8">
            {data.map((e) => (
              <div className="card cart-card mb-3" key={e.id}>
                <div className="card-body">
                  <div className="d-flex flex-wrap gap-3">
                    {/* Hotel Image */}
                    <img src={e.img} alt={e.name} className="cart-image" />

                    {/* Hotel Details */}
                    <div className="cart-details flex-grow-1">
                      <div className="d-flex justify-content-between">
                        <div className="text-start">
                          <h4>{e.name}</h4>

                          <p className="text-muted">{e.hotelName}</p>

                          <p className="text-muted">{e.location}</p>

                          <p className="text-muted">
                            {getNights(e)} Nights · {e.beds} · {e.guests} Guests
                          </p>

                          <p className="text-muted">Check-in: {e.Checkin}</p>

                          <p className="text-muted">Check-out: {e.Checkout}</p>
                        </div>

                        <h4 className="cart-price">{e.price}</h4>
                      </div>

                      {/* Quantity and Remove */}
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <div className="quantity-box">
                          <button
                            onClick={() => updateQuantity(e.id, -1)}
                            disabled={e.quantity === 1}
                          >
                            −
                          </button>

                          <span>{e.quantity}</span>

                          <button onClick={() => updateQuantity(e.id, 1)}>
                            +
                          </button>
                        </div>

                        <button
                          className="remove-btn"
                          onClick={() => removeRoom(e.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* PRICE DETAILS */}
            <div className="card cart-summary mt-4">
              <div className="card-body">
                <h4>Price Details</h4>

                <div className="summary-row">
                  <span>Total Rooms</span>
                  <span>{totalRooms}</span>
                </div>

                <div className="summary-row">
                  <span>Total Nights</span>
                  <span>{totalNights}</span>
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
                  <h4>Total Amount</h4>
                  <h4>₹{total.toLocaleString("en-IN")}</h4>
                </div>

                <button
                  className="btn checkout-btn"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-4">
            <div className="card checkout-card">
              <div className="card-body">
                <h4>Cart Summary</h4>

                <h2 className="summary-total">
                  ₹{total.toLocaleString("en-IN")}
                </h2>

                <p className="text-muted">Including 5% tax</p>

                <hr />

                <div className="summary-row">
                  <span>Total Rooms</span>
                  <span>{totalRooms}</span>
                </div>

                <div className="summary-row">
                  <span>Total Nights</span>
                  <span>{totalNights}</span>
                </div>

                <div className="summary-row">
                  <span>Tax</span>
                  <span>₹{tax.toLocaleString("en-IN")}</span>
                </div>
                  <hr />
                <button
                  className="btn checkout-btn"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
