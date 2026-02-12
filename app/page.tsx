"use client";

import { useEffect, useState } from "react";
import Background from "@/src/components/canvas/background";
import AdventureMap from "@/src/components/experience/adventuremap";
import SerotoninButton from "@/src/components/experience/serotoninbutton";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[#1e0b36]" />;

  return (
    <main className="relative selection:bg-lilac-glow/30">
      <Background />
      
      {/* Section 1: The Whisper */}
      <section className="h-[105vh] flex flex-col items-center justify-center px-6 text-center">
        {/* Adding a mt-20 or pt-20 helps drop the group down about 5-8% */}
        <div className="space-y-6 pt-24"> 
          <h1 className="text-6xl md:text-8xl font-serif font-light text-white/90 italic tracking-tight">
            Midnight <span className="text-shimmer">Bloom</span>
          </h1>
          <p className="font-sans uppercase tracking-[0.5em] text-[10px] text-petal-pink/40">
            A quiet space for us
          </p>
        </div>
      </section>

      {/* Section 2: The Memory (AdventureMap now handles its own containment) */}
      <div className="relative z-10">
        <AdventureMap />
      </div>

      {/* Section 3: The Finale */}
      <section className="min-h-screen flex flex-col items-center justify-center relative pb-20">
        <div className="absolute inset-0 bg-gradient-to-t from-[#fbcfe8]/10 to-transparent pointer-events-none" />
        <h2 className="font-serif italic text-3xl text-lilac-glow mb-12 opacity-80">
          For your heart...
        </h2>
        <SerotoninButton />
      </section>

      <footer className="py-10 text-center font-sans text-[9px] tracking-[0.3em] text-white/20">
        CREATED IN THE VELVET OF NIGHT
      </footer>
    </main>
  );
}