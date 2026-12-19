import { room_list } from "../../assets/assests";
import "./hotelCard.css";
import HotelDetails from "./HotelDetails";

export default function HotelCard() {
  return (
    <div className="container mt-5">
      <h2 className="mb-2">Featured Rooms</h2>

      <div className="hotel-scroll">
        {room_list.slice(0, 4).map((e, i) => {
          return <HotelDetails key={e.id} data={e} />;
        })}
      </div>
    </div>
  );
}