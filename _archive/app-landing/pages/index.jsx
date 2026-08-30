import Seo from "../components/Seo";
import Hero from "../components/sections/Hero";
import KineticText from "../components/sections/KineticText";
import Features from "../components/sections/Features";
import UseCase from "../components/sections/UseCase";
import Achievements from "../components/sections/Achievements";
import Metrics from "../components/sections/Metrics";
import SmartAssist from "../components/sections/SmartAssist";
import VideoReviews from "../components/sections/VideoReviews";
import Faq from "../components/sections/Faq";
import FinalCta from "../components/sections/FinalCta";
import { meta } from "../components/data";

export default function Home() {
  return (
    <>
      <Seo {...meta.home} path="/" />
      <Hero />
      <KineticText />
      <Features />
      <UseCase />
      <Achievements />
      <Metrics />
      <SmartAssist />
      <VideoReviews />
      <Faq />
      <FinalCta />
    </>
  );
}
