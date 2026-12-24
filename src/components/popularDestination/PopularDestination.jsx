import { useEffect, useState } from "react";
import { hotelApi } from "../../api/hotelApi";
import "./popularDestination.css";
import PopularDestinationCard from "./popularDestinationCard";
import { useNavigate } from "react-router-dom";
export default function PopularDestination() {
  const [destination, setDestination] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const navigate = useNavigate();

  async function fetchData() {
    try {
      const response = await hotelApi.get("/destinations");
      setDestination(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-2">Popular Destination</h2>

      <div className="destination-list d-flex flex-row gap-4 overflow-auto">
        {destination.slice(0, 5).map((e) => (
          <PopularDestinationCard
            key={e.id}
            data={e}
            onClick={() =>
              navigate(`/destinationdetails/${e.id}`)
            }
          />
        ))}
      </div>
    </div>
  );
}
