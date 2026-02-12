"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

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
];

// Random utility for particle physics
const random = (min: number, max: number) => Math.random() * (max - min) + min;

type Particle = {
  id: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  type: "heart" | "sparkle";
};

export default function SerotoninButton() {
  const [index, setIndex] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isPressed, setIsPressed] = useState(false);

  // Sound effect (Optional: creates a tiny 'pop' feel visually)
  const triggerExplosion = () => {
    // 1. Cycle Text
    setIndex((prev) => (prev + 1) % SEROTONIN_DOSES.length);
    setIsPressed(true);

    // 2. Generate Particles
    const newParticles: Particle[] = Array.from({ length: 20 }).map(() => ({
      id: Math.random().toString(36),
      x: random(-100, 100), // Explode L/R
      y: random(-100, -200), // Explode Upwards
      rotation: random(0, 360),
      scale: random(0.5, 1.5),
      type: Math.random() > 0.6 ? "sparkle" : "heart",
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    // Cleanup particles after animation
    setTimeout(() => {
      setParticles((prev) => prev.slice(20));
      setIsPressed(false);
    }, 2000);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[300px]">
      
      {/* 1. The Floating Particles Layer */}
      <div className="absolute inset-0 pointer-events-none flex justify-center items-center z-0">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
              animate={{ 
                x: p.x, 
                y: p.y, 
                opacity: 0, 
                scale: p.scale, 
                rotate: p.rotation 
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: random(1.5, 2.5), ease: "easeOut" }}
              className="absolute"
            >
              {p.type === "heart" ? (
                <Heart className="fill-rose-400 text-rose-400" size={16} />
              ) : (
                <Sparkles className="text-amber-200" size={12} />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 2. The Text Reveal (Cinematic Focus Pull) */}
      <div className="h-20 mb-12 flex items-center justify-center text-center px-4 relative z-10">
        <AnimatePresence mode="wait">
          <motion.h3
            key={index}
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-serif italic text-2xl md:text-4xl text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
          >
            {isPressed ? SEROTONIN_DOSES[index] : "For your heart..."}
          </motion.h3>
        </AnimatePresence>
      </div>

      {/* 3. The "Heartbeat" Button */}
      <motion.button
        onClick={triggerExplosion}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        className="group relative z-20"
      >
        {/* The Glow Halo */}
        <div className="absolute inset-0 bg-rose-500/30 rounded-full blur-2xl group-hover:bg-rose-500/50 transition-colors duration-500" />
        
        {/* The Button Body */}
        <div className="relative flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(225,29,72,0.15)] group-hover:border-rose-400/40 group-hover:bg-white/10 transition-all duration-300">
          
          {/* Animated Heart Icon */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart 
              className={`text-rose-400 transition-colors duration-300 ${isPressed ? 'fill-rose-400' : 'fill-transparent'}`} 
              size={20} 
            />
          </motion.div>

          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/80 group-hover:text-white">
            {isPressed ? "Boost Again" : "Invoke"}
          </span>
          
        </div>
      </motion.button>

    </div>
  );
}