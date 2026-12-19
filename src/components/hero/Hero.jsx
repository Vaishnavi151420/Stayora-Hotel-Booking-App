import { assests } from "../../assets/assests";
import BookingForm from "../bookingform/BookingForm";
import HeroSection from "../heroSection/HeroSection";


export default function Hero() {
  function submitHandler(values) {
    console.log(values);
  }

  return (
    <HeroSection
      image={assests.hero}
      title="Find Your Perfect Stay"
      description="At Stayora, we believe every journey deserves a perfect stay. From peaceful beachside escapes to luxurious city hotels, we bring you carefully selected accommodations that make every moment special. Whether you're planning a weekend getaway, a family vacation, or a romantic escape, let us help you find a place that feels like home."
    >
      <BookingForm onSearch={submitHandler} />
    </HeroSection>
  );
}
