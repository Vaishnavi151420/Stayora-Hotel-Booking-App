import { cardFeatures } from "../../assets/assests";
import "./hotelFeatures.css";

export default function HotelFeatures({
  heading = "Why stay with Stayora?",
  features = cardFeatures,
}) {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">{heading}</h2>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 ">
        {features.map((e) => {
          const Icon = e.icon;

          return (
            <div className="col " key={e.id}>
              <div className="card feature-card  h-100 p-3">
                <Icon className="feature-icon" />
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