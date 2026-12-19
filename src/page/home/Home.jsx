import HotelFeatures from "../../components/features/HotelFeatures";

import Hero from "../../components/hero/Hero";
import HotelCard from "../../components/hotelcard/HotelCard";

import PopularDestination from "../../components/popularDestination/PopularDestination";

export default function Home() {
  return (
    <>
      <div className="hero-section">
        <Hero />
        <PopularDestination />
        <HotelCard />
        <HotelFeatures />
      </div>
    </>
  );
}
