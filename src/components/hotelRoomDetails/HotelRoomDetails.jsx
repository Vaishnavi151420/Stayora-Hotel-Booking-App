
import { useEffect, useState } from "react";
import { hotelApi } from "../../api/hotelApi";
import "./hotelRoomDetails.css";

import { MdPeople } from "react-icons/md";
import { FaBed } from "react-icons/fa6";
import { TfiRulerAlt2 } from "react-icons/tfi";
import { TiTick } from "react-icons/ti";
import { IoLocationOutline } from "react-icons/io5";

import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

export default function HotelRoomDetials() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [roomList, setRoomList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch room details from API
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await hotelApi.get("/room_list");
      setRoomList(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  // Find selected hotel using URL id
  const hotel = roomList.find((e) => e.id === id);

  // Formik
  const { values, handleChange, handleSubmit } = useFormik({
    initialValues: {
      Checkin: "",
      Checkout: "",
    },

    onSubmit: submitHandler,
  });

  function submitHandler(values) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingHotel = cart.find((e) => e.id === hotel.id);

    if (existingHotel) {
      alert("This hotel is already in your cart!");
    } else {
      cart.push({
        ...hotel,
        quantity: 1,
        Checkin: values.Checkin,
        Checkout: values.Checkout,
      });

      localStorage.setItem("cart", JSON.stringify(cart));
    }

    navigate("/cart");
  }

  function handleBadgeColor(status) {
    if (status === "Popular") {
      return "success";
    } else if (status === "Top Rated") {
      return "warning";
    } else {
      return "danger";
    }
  }

  // Loading state
  if (loading) {
    return <h3 className="container mt-5">Loading hotel details...</h3>;
  }

  // Hotel not found
  if (!hotel) {
    return <h2 className="container mt-5">Hotel not found!</h2>;
  }

  return (
    <div className="hotel-details-page container py-4">
      <div className="hotel-details-card">

        {/* Hotel Image */}
        <div className="hotel-banner">
          <img src={hotel.img} alt={hotel.hotelName} />
        </div>

        <div className="hotel-content">

          {/* Hotel Name and Location */}
          <div className="d-flex justify-content-between align-items-start flex-wrap">
            <div>
              <h2>{hotel.hotelName}</h2>

              <h6 className="hotel-location fs-5">
                <IoLocationOutline className="fs-4 mb-1 me-2" />
                {hotel.location}
              </h6>
            </div>

            <span
              className={`badge bg-${handleBadgeColor(hotel.status)} p-2 px-3 rounded-pill`}
            >
              {hotel.status}
            </span>
          </div>

          {/* Rating and Reviews */}
          <div className="d-flex gap-2 align-items-center my-3">
            <span className="rating">⭐ {hotel.rating}</span>
            <span className="text-muted">({hotel.reviews} reviews)</span>
          </div>

          <hr />

          <div className="row g-4">

            {/* LEFT SIDE */}
            <div className="col-lg-8">
              <h3 className="room-heading">{hotel.name}</h3>

              <h4 className="section-title">Description</h4>
              <p className="hotel-description">{hotel.desc}</p>

              {/* Room Information */}
              <div className="room-info-grid">
                <div>
                  <span><MdPeople /></span>
                  <h6>{hotel.guests} Guests</h6>
                </div>

                <div>
                  <span><FaBed /></span>
                  <h6>{hotel.beds}</h6>
                </div>

                <div>
                  <span><TfiRulerAlt2 /></span>
                  <h6>{hotel.roomSize}</h6>
                </div>
              </div>

              <hr />

              {/* Amenities */}
              <h4 className="section-title">Amenities</h4>
              <div className="amenities-grid">
                {hotel.amenities.map((item, index) => (
                  <div key={index} className="amenity">
                    <TiTick color="green" className="fs-5" />
                    {item}
                  </div>
                ))}
              </div>

              <hr />

              {/* Room Facilities */}
              <h4 className="section-title">Room Facilities</h4>
              <div className="amenities-grid">
                {hotel.facilities.map((item, index) => (
                  <div key={index} className="amenity">
                    <TiTick color="green" className="fs-5" />
                    {item}
                  </div>
                ))}
              </div>

              <hr />

              {/* Hotel Highlights */}
              <h4 className="section-title">Hotel Highlights</h4>
              {hotel.highlights.map((item, index) => (
                <p key={index} className="highlight">
                  ⭐ {item}
                </p>
              ))}

              <hr />

              {/* Location */}
              <h4 className="section-title">Location</h4>
              <p className="hotel-address">
                <IoLocationOutline className="fs-5 mb-1 me-2" />
                {hotel.address}
              </p>
            </div>

            {/* RIGHT SIDE - BOOKING FORM */}
            <div className="col-lg-4">
              <form className="booking-card" onSubmit={handleSubmit}>

                <div className="booking-price">
                  <h2>{hotel.price}</h2>
                  <p>Per night</p>
                </div>

                <hr />

                {/* Check-in */}
                <div className="mb-3">
                  <label className="form-label">Check-in</label>
                  <input
                    type="date"
                    className="form-control"
                    name="Checkin"
                    value={values.Checkin}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Check-out */}
                <div className="mb-3">
                  <label className="form-label">Check-out</label>
                  <input
                    type="date"
                    className="form-control"
                    name="Checkout"
                    value={values.Checkout}
                    onChange={handleChange}
                    min={
                      values.Checkin
                        ? new Date(
                            new Date(values.Checkin).getTime() + 86400000
                          )
                            .toISOString()
                            .split("T")[0]
                        : undefined
                    }
                    required
                  />
                </div>

                <button type="submit" className="book-button w-100">
                  Book Now
                </button>

                <hr />

                {/* Check-in and Check-out Time */}
                <div className="check-time">
                  <div>
                    <p>Check-in</p>
                    <h6>{hotel.checkIn}</h6>
                  </div>

                  <div>
                    <p>Check-out</p>
                    <h6>{hotel.checkOut}</h6>
                  </div>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
