import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { hotelApi } from "../../api/hotelApi";
import { IoArrowForward } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import HeroSection from "../heroSection/HeroSection";
import "./destHero.css";

export default function Destination() {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [destination, setDestination] = useState([]);

  const navigate = useNavigate();

  // Fetch destinations from backend
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await hotelApi.get("/destinations");
      setDestination(response.data);
    } catch (error) {
      console.log("Error fetching destinations:", error);
    }
  }

  function handleChange(event) {
    const value = event.target.value;
    setCity(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const result = destination.filter((e) =>
      e.city.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(result);
  }

  function handleSearch(selectedCity) {
    if (!selectedCity.trim()) return;

    navigate(
      `/hotel?destination=${encodeURIComponent(selectedCity.trim())}`
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    const matchedCity = destination.find(
      (e) => e.city.toLowerCase() === city.trim().toLowerCase()
    );

    if (matchedCity) {
      handleSearch(matchedCity.city);
    }
  }

  return (
    <HeroSection
      image="/images/heroabout.jpg"
      title="Explore Beautiful Destinations"
      description="From the golden beaches of Bali to the vibrant streets of London, explore breathtaking destinations filled with unforgettable experiences. Whether you dream of relaxing by crystal-clear waters, discovering cultural treasures, enjoying scenic landscapes, or exploring exciting city life, find the perfect destination for your next adventure. Let Stayora help you turn your travel dreams into beautiful memories."
    >
      <form
        className="destination-search rounded-pill w-50 bg-body mt-5"
        onSubmit={handleSubmit}
      >
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search your destination..."
          className="form-control"
          value={city}
          onChange={handleChange}
        />

        <button type="submit" className="search-arrow">
          <IoArrowForward />
        </button>

        {suggestions.length > 0 && (
          <div className="destination-suggestions">
            {suggestions.map((e) => (
              <button
                type="button"
                key={e.city}
                className="suggestion-item"
                onClick={() => handleSearch(e.city)}
              >
                {e.city}
              </button>
            ))}
          </div>
        )}
      </form>
    </HeroSection>
  );
}