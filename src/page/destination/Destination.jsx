import DestCard from "../../components/destCard/DestCard";
import DestHero from "../../components/destHero/DestHero";
import DestPoplular from "../../components/destPopular/DestPopular";
import PopularDestination from "../../components/popularDestination/PopularDestination";
import PopularDestinationCard from "../../components/popularDestination/popularDestinationCard";

export default function Destination() {
  return (
    <>
      <DestHero />
      <DestPoplular/>
      <DestCard/>
    </>
  );
}
