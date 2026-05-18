import React, { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import BasketballSection from "@/components/sections/BasketballSection";
import BadmintonSection from "@/components/sections/BadmintonSection";
import PoolSection from "@/components/sections/PoolSection";
import SportsCity from "@/components/sections/SportsCity";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import StatsBand from "@/components/sections/StatsBand";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div data-testid="home-page" className="relative bg-obsidian text-white">
      {!loaded && <Loader />}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <BasketballSection />
        <BadmintonSection />
        <PoolSection />
        <SportsCity />
        <ProjectShowcase />
        <StatsBand />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
