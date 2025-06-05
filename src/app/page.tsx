import Image from "next/image";
import HeroSection from "./components/Hero";
import SponsorSplit from "./components/SponsorSplit";
import SponsorshipSection from "./components/Sponsorshipsection";
import GlobalSponsorshipSection from "./components/GlobalSponsorshipSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <SponsorSplit />
      <SponsorshipSection />
      <GlobalSponsorshipSection />
    </div>

  );
}
