
import "./hotelCard.css";
import HotelDetails from "./HotelDetails";
import { hotelApi } from "../../api/hotelApi";
import { useEffect, useState } from "react";

export default function HotelCard() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const response = await hotelApi.get("/room_list");
    setdata(response.data);
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-2">Featured Rooms</h2>

      <div className="hotel-scroll">
        {data.slice(0, 4).map((e, i) => {
          return <HotelDetails key={e.id} data={e} />;
        })}
      </div>
    </div>
  );
}
