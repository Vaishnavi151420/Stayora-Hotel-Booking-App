import "../hotelCard/hotelcard.css";
import HotelDetails from "../hotelcard/HotelDetails";
import "./hotelpage.css";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { hotelApi } from "../../api/hotelApi";

export default function Hotelpage() {
  const [searchParams] = useSearchParams();

  // Get booking form values
  const searchCity = searchParams.get("destination") || "";

  // Store backend data
  const [roomList, setRoomList] = useState([]);
  const [destination, setDestination] = useState([]);

  // Store filtered hotel data
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  // Store filter values
  const [formData, setFormData] = useState({
    city: searchCity,
    price: 50000,
    rating: "",
    status: "",
  });

  // Fetch data from backend
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const roomResponse = await hotelApi.get("/room_list");
      const destinationResponse = await hotelApi.get("/destinations");

      setRoomList(roomResponse.data);
      setDestination(destinationResponse.data);

      // Filter hotels according to searched city
      if (searchCity) {
        const filteredHotels = roomResponse.data.filter((hotel) =>
          hotel.location.toLowerCase().includes(searchCity.toLowerCase()),
        );

        setData(filteredHotels);
      } else {
        setData(roomResponse.data);
      }
    } catch (error) {
      console.log("Error fetching hotel data:", error);
    } finally {
      setLoading(false);
    }
  }

  // Handle input changes
  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  // Apply filters
  function handleSubmit(event) {
    event.preventDefault();

    const result = roomList.filter((hotel) => {
      const hotelPrice = Number(hotel.price.replace(/[₹,]/g, ""));

      return (
        (formData.city === "" ||
          hotel.location
            .toLowerCase()
            .includes(formData.city.toLowerCase())) &&
        hotelPrice <= Number(formData.price) &&
        (formData.rating === "" ||
          hotel.rating >= Number(formData.rating)) &&
        (formData.status === "" || hotel.status === formData.status)
      );
    });

    setData(result);
  }

  // Clear filters
  function clearFilters() {
    setFormData({
      city: "",
      price: 50000,
      rating: "",
      status: "",
    });

    setData(roomList);
  }

  if (loading) {
    return <h3 className="container mt-5">Loading hotels...</h3>;
  }

  return (
    <div className="container mt-5">
      <div className="row g-4">
        {/* Filter Section */}
        <div className="col-lg-3 col-md-4">
          <aside className="card shadow-sm border-0 p-3 filter-sidebar">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Filter Hotels</h5>

              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={clearFilters}
              >
                Clear
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Select City */}
              <div className="mb-3">
                <label className="form-label fw-medium">Select City</label>

                <select
                  className="form-select"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                >
                  <option value="">All Cities</option>

                  {destination.map((e) => (
                    <option key={e.city} value={e.city}>
                      {e.city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="form-label fw-medium">
                  Price per night
                </label>

                <div className="d-flex justify-content-between mb-2">
                  <span>₹5,000</span>
                  <span>
                    ₹{Number(formData.price).toLocaleString("en-IN")}
                  </span>
                </div>

                <input
                  className="form-range"
                  type="range"
                  name="price"
                  min="5000"
                  max="50000"
                  step="1000"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              {/* Star Rating */}
              <div className="mb-3">
                <label className="form-label fw-medium">Star Rating</label>

                <div className="d-flex flex-column gap-2">
                  {[5, 4, 3].map((rating) => (
                    <div className="form-check" key={rating}>
                      <input
                        className="form-check-input"
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={formData.rating === String(rating)}
                        onChange={handleChange}
                      />

                      <label className="form-check-label">
                        {rating} Star & Above
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room Status */}
              <div className="mb-3 pt-3">
                <label className="form-label fw-medium">Room Status</label>

                <div className="d-flex flex-column gap-2">
                  {["Popular", "Top Rated", "Available"].map((status) => (
                    <div className="form-check" key={status}>
                      <input
                        className="form-check-input"
                        type="radio"
                        name="status"
                        value={status}
                        checked={formData.status === status}
                        onChange={handleChange}
                      />

                      <label className="form-check-label">
                        {status}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <button type="submit" className="btn custom-btn">
                Apply Filter
              </button>
            </form>
          </aside>
        </div>

        {/* Hotel Cards Section */}
        <div className="col-lg-9 col-md-8">
          <p className="text-muted">Showing {data.length} Hotels</p>

          <div className="hotel-grid ms-5">
            {data.length > 0 ? (
              data.map((e) => (
                <div className="hotel-grid-item mt-3" key={e.id}>
                  <HotelDetails data={e} />
                </div>
              ))
            ) : (
              <p>No hotels found matching your filters.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}