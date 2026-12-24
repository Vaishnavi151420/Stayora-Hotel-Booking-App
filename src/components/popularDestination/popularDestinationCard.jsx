import "./popularDestination.css"

export default function PopularDestinationCard(props) {
  const { img, city, location } = props.data;


  return (
    <div
      className="destination-card position-relative"
      onClick={props.onClick}
      style={{ cursor: "pointer" }}
    >
      <img src={img} alt={city} className="img-fluid" />

      <div className="img-text position-absolute bottom-0 start-0 p-3 text-white">
        <h4 className="fs-3">{city}</h4>
        <h6>{location}</h6>
       
      </div>

     
    </div>
  );
}
