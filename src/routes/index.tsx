import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Journey } from "@/components/Journey";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { TrackingResults } from "@/components/TrackingResults";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "TrackPro — every parcel, held in view" },
      {
        name: "description",
        content:
          "TrackPro watches 240+ carriers on one API. Live routes, precise ETAs, and a human on chat in under 40 seconds.",
      },
      { property: "og:title", content: "TrackPro — every parcel, held in view" },
      {
        property: "og:description",
        content: "Live parcel intelligence across 240+ carriers. One tracking screen, no account required.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Landing() {
  const [activeTracking, setActiveTracking] = useState<string | null>(null);

  useEffect(() => {
    const pending = localStorage.getItem("pendingTrackingNumber");
    if (pending) {
      setActiveTracking(pending);
      localStorage.removeItem("pendingTrackingNumber");
      
      // Smooth scroll to results
      setTimeout(() => {
        const el = document.getElementById("results");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 600);
    }
  }, []);

  const handleTrack = (code: string) => {
    setActiveTracking(code);
    
    // Smooth scroll to results
    setTimeout(() => {
      const el = document.getElementById("results");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  return (
    <main className="min-h-screen bg-ink text-bone">
      <SmoothScroll />
      <Cursor />
      <Nav />
      <Hero onTrack={handleTrack} />
      
      {activeTracking && (
        <TrackingResults 
          trackingNumber={activeTracking} 
          onReset={() => setActiveTracking(null)} 
        />
      )}
      
      <HowItWorks />
      <Journey />
      <Services />
      <Stats />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
