import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import Clients from "@/components/Clients";
import Expertise from "@/components/Expertise";
import RecentWork from "@/components/RecentWork";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-ivory">
      <Header />
      <Hero />
      <WhoWeAre />
      <Clients />
      <Expertise />
      <RecentWork />
      <CTA />
      <Footer />
    </main>
  );
}
