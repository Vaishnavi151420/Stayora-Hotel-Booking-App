import { useEffect, useState } from "react";
import { hotelApi } from "../../api/hotelApi";
import PopularDestinationCard from "../popularDestination/popularDestinationCard";
import "./destPopular.css";
import { useNavigate } from "react-router-dom";

export default function DestPoplular() {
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

  return (
    <>
      <div className="container mt-5">
        <h6>Popular Destinations</h6>
        <h4 className="fs-1">Dream. Explore. Stay.</h4>

        <div className="custom-card">
          {destination.map((e) => (
            <PopularDestinationCard
              key={e.city}
              data={e}
              onClick={() => navigate(`/destinationdetails/${e.id}`)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
