import { assests } from "../../assets/assests";
import "./destCard.css";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function DestCard() {
  const navigate = useNavigate();

  return (
    <div className="container my-5">
      <div className="dest-card rounded-4 overflow-hidden">
        <div className="dest-text">
          <h2>Your Next Getaway Awaits!</h2>

          <p>Plan your perfect trip with Stayora.</p>

          <button
            className="btn dest-btn d-inline-flex align-items-center gap-2"
            onClick={() => navigate("/hotel")}
          >
            Explore Hotels
            <FaArrowRight />
          </button>
        </div>

        <div className="dest-image">
          <img src={assests.hero} alt="Beautiful hotel" />
        </div>
      </div>
    </div>
  );
}
