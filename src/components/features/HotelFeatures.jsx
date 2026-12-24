import { useEffect, useState } from "react";
import { hotelApi } from "../../api/hotelApi";
import {
  FaHotel,
  FaSwimmingPool,
  FaUtensils,
  FaWifi,
  FaSpa,
  FaConciergeBell,
} from "react-icons/fa";

import "./hotelFeatures.css";

// Map backend icon names to React icon components
const iconList = {
  FaHotel,
  FaSwimmingPool,
  FaUtensils,
  FaWifi,
  FaSpa,
  FaConciergeBell,
};

export default function HotelFeatures({
  heading = "Why stay with Stayora?",
}) {
  const [features, setFeatures] = useState([]);

  // Fetch features from backend
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await hotelApi.get("/cardFeatures");
      setFeatures(response.data);
    } catch (error) {
      console.log("Error fetching features:", error);
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">{heading}</h2>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {features.map((e) => {
          const Icon = iconList[e.icon];

          return (
            <div className="col" key={e.id}>
              <div className="card feature-card h-100 p-3">
                {Icon && <Icon className="feature-icon" />}

                <h4>{e.title}</h4>
                <p>{e.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}