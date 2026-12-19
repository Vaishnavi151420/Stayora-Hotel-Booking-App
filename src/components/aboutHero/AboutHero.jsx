import HeroSection from "../heroSection/HeroSection";
import { assests } from "../../assets/assests";

export default function AboutHero() {
  return (
    <>
      <HeroSection
        image={assests.abouthero}
        title="Your Journey, Our Passion"
        description="At Stayora, we believe every journey deserves a beautiful place to stay. We are dedicated to making travel easier and more memorable by helping you discover comfortable stays, explore beautiful destinations, and create unforgettable experiences. Whether it's a relaxing getaway, a family vacation, or a spontaneous adventure, we're here to make every stay feel special."
      />
    </>
  );
}