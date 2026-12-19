import { destination } from "../../assets/assests";
import PopularDestinationCard from "../popularDestination/popularDestinationCard";
import "./destPopular.css";

export default function DestPoplular() {
  return (
    <>
      <div className="container mt-5">
        <h6>Popular Destinations</h6>
        <h4 className="fs-1">Dream. Explore. Stay.</h4>

        <div className="custom-card">
          {destination.map((e, i) => (
            <PopularDestinationCard key={i} data={e} />
          ))}
        </div>
      </div>
    </>
  );
}
