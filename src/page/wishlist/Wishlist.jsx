import { room_list } from "../../assets/assests";
import "./wishlist.css";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
    return room_list.filter((hotel) => saved.includes(hotel.id));
  });


  function moveToCart(hotel) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === hotel.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...hotel, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    removeWishlist(hotel.id);
    navigate("/cart");
  }
  

  function removeWishlist(id) {
    const updatedWishlist = wishlist.filter((hotel) => hotel.id !== id);
    setWishlist(updatedWishlist);
    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist.map((hotel) => hotel.id)),
    );
  }

  return (
    <div className="container wishlist-container my-5">
      <h2 className="wishlist-title mb-4">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <h5>No hotels added to wishlist yet!</h5>
      ) : (
        wishlist.map((e) => (
          <div className="card wishlist-card mb-4" key={e.id}>
            <div className="row g-0 align-items-center">
              <div className="col-md-3">
                <img src={e.img} alt={e.name} className="wishlist-img" />
              </div>

              <div className="col-md-6">
                <div className="card-body">
                  <h5>{e.name}</h5>
                  <p>{e.location}</p>
                  <p>⭐ {e.rating}</p>
                  <p>{e.desc}</p>
                  <h5>₹{e.price} / night</h5>
                </div>
              </div>

              <div className="col-md-3">
                <div className="wishlist-action">
                  <button
                    onClick={() => moveToCart(e)}
                    className="btn move-cart-btn"
                  >
                    Move to Cart
                  </button>

                  <button
                    className="btn remove-btn"
                    onClick={() => removeWishlist(e.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
