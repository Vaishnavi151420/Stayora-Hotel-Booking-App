import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { hotelApi } from "../../api/hotelApi";
import HeroSection from "../../components/heroSection/HeroSection";

import "./destinationDetails.css";

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch all destinations
        const response = await hotelApi.get("/destinations");

        // Find the selected destination using its ID
        const destinations = response.data;

        const selectedDestination = destinations.find(
          (item) => String(item.id) === String(id),
        );

        if (!selectedDestination) {
          setError("Destination not found.");
          setDestination(null);
          return;
        }

        setDestination(selectedDestination);
      } catch (err) {
        console.error("Error fetching destination:", err);
        setError("Unable to load destination. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  if (loading) {
    return (
      <div className="destination-loading">
        <div className="spinner-border text-warning"></div>
        <p>Loading destination...</p>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="destination-error">
        <h2>{error || "Destination not found."}</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  const exploreHotels = () => {
    navigate(`/hotel?destination=${encodeURIComponent(destination.city)}`);
  };

  return (
    <div className="destination-details">
      {/* HERO SECTION */}
      <div className="destination-details-hero">
        <HeroSection
          image={destination.img}
          title={destination.city}
          description={destination.tagline}
          className="hero--destination"
        >
          <div className="destination-hero-content">

            <button className="destination-explore-btn" onClick={exploreHotels}>
              Explore Hotels
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </HeroSection>
      </div>

      {/* OVERVIEW */}
      <section className="container destination-overview">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <span className="destination-subtitle">
              DISCOVER THE DESTINATION
            </span>

            <h2>Welcome to {destination.city}</h2>

            <p className="destination-description">{destination.description}</p>
          </div>

          <div className="col-lg-5">
            <div className="destination-info-card">
              <h4>Travel Information</h4>

              {[
                {
                  icon: "bi-calendar3",
                  label: "Best Time to Visit",
                  value: destination.bestTime,
                },
                {
                  icon: "bi-clock",
                  label: "Recommended Duration",
                  value: destination.duration,
                },
                {
                  icon: "bi-wallet2",
                  label: "Estimated Budget",
                  value: destination.budget,
                },
                {
                  icon: "bi-translate",
                  label: "Language",
                  value: destination.language,
                },
                {
                  icon: "bi-currency-exchange",
                  label: "Currency",
                  value: destination.currency,
                },
              ].map((item) => (
                <div className="destination-info-item" key={item.label}>
                  <i className={`bi ${item.icon}`}></i>

                  <div>
                    <span>{item.label}</span>
                    <p>{item.value || "Not available"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      {destination.highlights?.length > 0 && (
        <section className="destination-highlights">
          <div className="container">
            <div className="destination-section-heading">
              <span className="destination-subtitle">EXPERIENCE THE BEST</span>

              <h2>What Makes {destination.city} Special?</h2>

              <p>
                Discover the experiences that make this destination
                unforgettable.
              </p>
            </div>

            <div className="row g-4 mt-3">
              {destination.highlights.map((highlight, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div className="highlight-card">
                    <i className="bi bi-check-circle-fill"></i>
                    <h5>{highlight}</h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ATTRACTIONS */}
      {destination.attractions?.length > 0 && (
        <section className="container destination-attractions">
          <div className="destination-section-heading">
            <span className="destination-subtitle">PLACES TO EXPLORE</span>

            <h2>Popular Attractions</h2>

            <p>Explore the must-visit places in {destination.city}.</p>
          </div>

          <div className="row g-4 mt-3">
            {destination.attractions.map((attraction, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="attraction-card">
                  <div className="attraction-image">
                    <img src={attraction.img} alt={attraction.name} />
                  </div>

                  <div className="attraction-content">
                    <h5>{attraction.name}</h5>
                    <p>{attraction.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TRAVEL TIPS */}
      {destination.tips?.length > 0 && (
        <section className="destination-tips">
          <div className="container">
            <div className="destination-section-heading">
              <span className="destination-subtitle">PLAN YOUR JOURNEY</span>

              <h2>Travel Tips</h2>

              <p>A few helpful things to know before your trip.</p>
            </div>

            <div className="row g-4 mt-3">
              {destination.tips.map((tip, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div className="travel-tip-card">
                    <i className="bi bi-lightbulb"></i>
                    <p>{tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BOTTOM CTA */}
      <section className="container destination-cta">
        <div className="destination-cta-content">
          <span>YOUR NEXT ADVENTURE STARTS HERE</span>

          <h2>Ready to explore {destination.city}?</h2>

          <p>
            Find your perfect stay and make your journey memorable with Stayora.
          </p>

          <button onClick={exploreHotels}>
            Find Your Stay
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </section>
    </div>
  );
}
