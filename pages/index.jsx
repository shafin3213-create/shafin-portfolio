import Seo from "../components/Seo";
import Hero from "../components/Hero";
import HomeAbout from "../components/HomeAbout";
import Principles from "../components/Principles";
import LiveByProof from "../components/LiveByProof";
import Services from "../components/Services";
import ClientsMarquee from "../components/ClientsMarquee";
import SelectedWorks from "../components/SelectedWorks";
import ImageMarquee from "../components/ImageMarquee";
import Credentials from "../components/Credentials";
import Interests from "../components/Interests";
import CTA from "../components/CTA";
import { meta } from "../components/data";

export default function Home() {
  return (
    <>
      <Seo {...meta.home} path="/" />
      <Hero />
      <HomeAbout />
      <Principles />
      <LiveByProof />
      <Services />
      <ClientsMarquee />
      <SelectedWorks />
      <ImageMarquee />
      <Credentials />
      <Interests />
      <CTA />
    </>
  );
}
