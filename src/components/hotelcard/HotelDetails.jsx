import "./hotelCard.css";
import { IoLocationOutline } from "react-icons/io5";
import { IoIosHeartEmpty, IoIosHeart } from "react-icons/io";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HotelDetails(props) {
  const { id, img, name, rating, hotelName, price, status, location } =
    props.data;

  const [isLiked, setIsLiked] = useState(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    return wishlist.includes(id);
  });

  

  function handleWishlist(event) {
    event.stopPropagation();

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.includes(id)) {
      wishlist = wishlist.filter((item) => item !== id);
      setIsLiked(false);
    } else {
      wishlist.push(id);
      setIsLiked(true);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }

  const navigate = useNavigate();

  function gotoHotelDetails() {
    navigate(`/hotelroomdetails/${id}`);
  }

  function handleBagdeColor(status) {
    if (status == "Popular") {
      return "success";
    } else if (status == "Top Rated") {
      return "warning";
    } else {
      return "danger";
    }
  }

  return (
    <div
      className="card hotel-card shadow-sm border-0"
      onClick={gotoHotelDetails}
      style={{ cursor: "pointer" }}
    >
      <div className="hotel-image">
        <img src={img} className="card-img-top" height={230} alt={name} />

        <div
          className={`custom-icon ${isLiked ? "Liked" : ""}`}
          onClick={handleWishlist}
        >
          {isLiked ? <IoIosHeart /> : <IoIosHeartEmpty />}
        </div>

        <span className={`badge bg-${handleBagdeColor(status)} custom-badge`}>
          {status}
        </span>
      </div>

      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title mb-0">{name}</h5>
          <span className="fw-medium">⭐ {rating}</span>
        </div>

        <IoLocationOutline />
        <span className="fw-medium p-2">{location}</span>

        <p className="card-text text-muted mt-2">{hotelName}</p>

        <div className="d-flex justify-content-between align-items-center">
          <h4 className="mb-0">{price}</h4>

          <button
            className="card-btn py-2 px-3 rounded-pill"
            onClick={(event) => {
              event.stopPropagation();
              gotoHotelDetails();
            }}
          >
            Show Details
          </button>
        </div>
      </div>
    </div>
  );
}
