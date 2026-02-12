"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Star } from "lucide-react";

// The "Fuel" for the button
const SEROTONIN_DOSES = [
  "A galaxy in human form.",
  "You are my favorite notification.",
  "The universe shifted when we met.",
  "My quiet place in a loud world.",
  "You make the timeline worth scrolling.",
  "Starlight looks jealous next to you.",
  "The reason I look at my phone and smile.",
  "Pure magic, no tricks.",
  "You are the best part of every day.",
];

// Random utility for particle physics
const random = (min: number, max: number) => Math.random() * (max - min) + min;

type Particle = {
  id: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  type: "heart" | "sparkle" | "star";
  color: string;
};

export default function SerotoninButton() {
  const [index, setIndex] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isPressed, setIsPressed] = useState(false);

  const triggerExplosion = () => {
    // 1. Cycle Text
    setIndex((prev) => (prev + 1) % SEROTONIN_DOSES.length);
    setIsPressed(true);

    // 2. Generate Particles (Richer variety)
    const newParticles: Particle[] = Array.from({ length: 25 }).map(() => {
      const typeChance = Math.random();
      let type: "heart" | "sparkle" | "star" = "heart";
      if (typeChance > 0.6) type = "sparkle";
      if (typeChance > 0.9) type = "star";

      // Rose, Gold, and White mix
      const colors = ["text-rose-400", "text-rose-300", "text-amber-200", "text-white"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      return {
        id: Math.random().toString(36),
        x: random(-120, 120), // Wider spread
        y: random(-150, -300), // Higher float
        rotation: random(0, 360),
        scale: random(0.4, 1.2),
        type,
        color: randomColor,
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);

    // Cleanup
    setTimeout(() => {
      setParticles((prev) => prev.slice(25));
      setIsPressed(false);
    }, 2500);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[400px]">
      
      {/* 1. The Floating Particles Layer */}
      <div className="absolute inset-0 pointer-events-none flex justify-center items-center z-0">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{ 
                x: p.x, 
                y: p.y, 
                opacity: [0, 1, 0], // Fade in then out
                scale: p.scale, 
                rotate: p.rotation 
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: random(2, 3), ease: [0.22, 1, 0.36, 1] }} // Cubic bezier for "float" feel
              className={`absolute ${p.color}`}
            >
              {p.type === "heart" ? (
                <Heart className="fill-current" size={20} />
              ) : p.type === "star" ? (
                <Star className="fill-current" size={14} />
              ) : (
                <Sparkles size={16} />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 2. The Text Reveal (Cinematic Focus Pull) - UPDATED FONT */}
      <div className="h-28 mb-12 flex items-center justify-center text-center px-4 relative z-10 w-full max-w-xl">
        <AnimatePresence mode="wait">
          <motion.h3
            key={index}
            initial={{ opacity: 0, y: 20, filter: "blur(15px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(15px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif italic text-4xl md:text-6xl text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)] leading-tight"
          >
            {isPressed ? SEROTONIN_DOSES[index] : "Reveal a secret..."}
          </motion.h3>
        </AnimatePresence>
      </div>

      {/* 3. The "Living Glass" Button */}
      <motion.button
        onClick={triggerExplosion}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative z-20 cursor-pointer"
      >
        {/* Outer Bloom (Atmosphere) */}
        <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-[40px] group-hover:bg-rose-500/40 transition-all duration-700" />
        
        {/* The Button Body */}
        <div 
          className="relative flex items-center gap-4 px-10 py-5 rounded-full transition-all duration-500 overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(20px)',
            // The "Neon Tube" border effect
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.1), 
              0 0 30px rgba(244, 114, 182, 0.2), 
              inset 0 0 20px rgba(244, 114, 182, 0.1)
            `
          }}
        >
          {/* Inner Gradient Sweep on Hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />

          {/* Animated Heart Icon */}
          <motion.div 
            animate={{ scale: [1, 1.15, 1] }} 
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
             {/* Glow behind the heart */}
            <div className="absolute inset-0 bg-rose-500 blur-md opacity-50" />
            <Heart 
              className={`relative z-10 text-rose-300 transition-all duration-300 ${isPressed ? 'fill-rose-400 scale-110' : 'fill-rose-500/20'}`} 
              size={24} 
            />
          </motion.div>

          <span className="font-mono text-xs uppercase tracking-[0.3em] text-rose-100/90 group-hover:text-white transition-colors shadow-black drop-shadow-md">
            {isPressed ? "Boost Again" : "Invoke"}
          </span>
          
        </div>
      </motion.button>

    </div>
  );
}