import { destination } from "../../assets/assests";
import "./popularDestination.css";
import PopularDestinationCard from "./popularDestinationCard";

export default function PopularDestination() {
  return (
    <div className="container mt-5" >
      <h2 className="mb-2">Popular Destination</h2>

      <div className="destination-list d-flex flex-row gap-4 overflow-auto">
        {destination.slice(0,5).map((e, i) => (
          <PopularDestinationCard key={i} data={e} />
        ))}
      </div>
    </div>
  );
}