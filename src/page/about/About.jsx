import AboutCard from "../../components/aboutcard/AboutCard";
import AboutHero from "../../components/aboutHero/AboutHero";
import { assests } from "../../assets/assests";
import AboutCom from "../../components/aboutCom/AboutCom";

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutCard
        image={assests.room1}
        subtitle="Why Choose Us"
        title="Experience Hospitality Like Never Before"
        description="Discover the perfect blend of luxury, comfort, and convenience. With beautifully designed rooms, friendly staff, and dedicated 24/7 support, we ensure every guest enjoys a seamless and memorable stay."
        imagePosition="left"
      />
      <AboutCom />
      <AboutCard
        image={assests.room2}
        subtitle="Our Vision"
        title="Creating memorable experiences"
        description="We believe every stay should be special. Our goal is to provide comfort, luxury and unforgettable experiences."
        imagePosition="right"
      />
      
    </>
  );
}
