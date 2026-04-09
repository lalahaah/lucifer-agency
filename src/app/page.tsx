import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import WhoWeAre from "@/components/WhoWeAre";
import Expertise from "@/components/Expertise";
import RecentWork from "@/components/RecentWork";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <Clients />
      <WhoWeAre />
      <Expertise />
      <RecentWork />
      <CTA />
      <Footer />
    </main>
  );
}
