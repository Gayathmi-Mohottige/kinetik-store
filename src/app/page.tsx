import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import CategoryTiles from "@/components/home/CategoryTiles";
import LatestGrid from "@/components/home/LatestGrid";
import ActivityTiles from "@/components/home/ActivityTiles";
import EthosStats from "@/components/home/EthosStats";
import Newsletter from "@/components/home/Newsletter";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Reveal>
        <CategoryTiles />
      </Reveal>
      <Reveal>
        <LatestGrid />
      </Reveal>
      <ActivityTiles />
      <Reveal>
        <EthosStats />
      </Reveal>
      <Newsletter />
    </>
  );
}
