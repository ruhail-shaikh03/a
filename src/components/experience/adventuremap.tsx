"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence
} from "framer-motion";
import { MapPin, Calendar, ChevronRight } from "lucide-react";
import { useMemoryStore, Memory } from "@/src/lib/store";

// ---------------------------------------------------------
// 1. Physics Engine: 3D Magnetic Tilt
// ---------------------------------------------------------
const TiltCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const brightness = useTransform(mouseY, [-0.5, 0.5], [1.2, 0.8]);

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative perspective-1000 ${className}`}
    >
      <motion.div
        style={{ filter: useMotionTemplate`brightness(${brightness})`, transformStyle: "preserve-3d" }}
        className="relative z-10 h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// ---------------------------------------------------------
// 2. Environment: Parallax Space Background
// ---------------------------------------------------------
const ParallaxSpace = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 4000], [0, 600]);
  const y2 = useTransform(scrollY, [0, 4000], [0, 200]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
       {/* Deep Void Gradient */}
       <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0f0720] to-[#020617]" />
       
       {/* Ambient Fog Orbs */}
       <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-900/10 blur-[120px] animate-pulse-slow" />
       <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-rose-900/10 blur-[120px] animate-pulse-slow delay-1000" />

       {/* Parallax Stars */}
       <motion.div style={{ y: y1 }} className="absolute inset-0 opacity-40">
         <div className="absolute top-20 left-10 w-1 h-1 bg-white rounded-full shadow-[0_0_5px_white]" />
         <div className="absolute top-1/3 right-20 w-1.5 h-1.5 bg-indigo-300 rounded-full blur-[1px]" />
         <div className="absolute top-2/3 left-1/4 w-1 h-1 bg-white rounded-full" />
       </motion.div>
       <motion.div style={{ y: y2 }} className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 right-1/2 w-1 h-1 bg-white rounded-full" />
       </motion.div>
    </div>
  );
};

// ---------------------------------------------------------
// 3. Component: The Star Node (Memory) - READ ONLY
// ---------------------------------------------------------
const MemoryNode = ({ data, index }: { data: Memory; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative z-20 flex w-full items-center justify-between ${isEven ? "flex-row" : "flex-row-reverse"}`}>
      
      {/* CARD SIDE (42% Width) */}
      <div className="w-[42%] max-w-md">
        <TiltCard>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group relative p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-lilac-glow/40 transition-colors cursor-default"
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-4 opacity-70 border-b border-white/10 pb-2">
               <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-lilac-glow">
                 <Calendar size={10} /> {data.date}
               </div>
               <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-lilac-glow">
                 <MapPin size={10} /> {data.location}
               </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-serif italic text-white mb-3 drop-shadow-lg">
              {data.title}
            </h3>

            {/* Note */}
            {data.note && (
              <p className="text-sm font-sans text-indigo-100/70 font-light leading-relaxed">
                {data.note}
              </p>
            )}

            {/* Tech Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-white/20" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-white/20" />
          </motion.div>
        </TiltCard>
      </div>

      {/* CENTER NODE (16% Width) */}
      <div className="w-[16%] flex justify-center relative">
         <motion.div 
           initial={{ scale: 0 }}
           whileInView={{ scale: 1 }}
           transition={{ type: "spring", stiffness: 200, damping: 15 }}
           className="relative z-20 w-4 h-4"
         >
            <div className="absolute inset-0 rounded-full bg-white shadow-[0_0_15px_white]" />
            <div className="absolute inset-[-4px] rounded-full bg-lilac-glow blur-sm opacity-50 animate-ping" />
         </motion.div>
      </div>

      {/* BALANCE SPACE (42% Width) */}
      <div className="w-[42%] max-w-md" />
    </div>
  );
};

// ---------------------------------------------------------
// 4. Main AdventureMap Orchestrator
// ---------------------------------------------------------
export default function AdventureMap() {
  const { memories } = useMemoryStore();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const ITEM_HEIGHT = 300; 
  const TOTAL_HEIGHT = Math.max(800, memories.length * ITEM_HEIGHT + 400);

  const generateWindingPath = () => {
    let path = `M 50 0 L 50 100 `; 
    memories.forEach((_, i) => {
       const y = 100 + i * ITEM_HEIGHT;
       path += `C 50 ${y + 50}, ${i % 2 === 0 ? 60 : 40} ${y + 150}, 50 ${y + ITEM_HEIGHT} `;
    });
    path += `L 50 ${TOTAL_HEIGHT}`;
    return path;
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-screen py-32">
      {/* Background Layer */}
      <ParallaxSpace />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        
        {/* START MARKER */}
        <div className="flex flex-col items-center mb-32">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1, type: "spring" }} className="relative w-4 h-4 bg-white rounded-full shadow-[0_0_20px_white]">
            <div className="absolute inset-0 bg-lilac-glow blur-md opacity-60 animate-pulse" />
          </motion.div>
          <h2 className="mt-6 font-serif italic text-3xl text-white/90">The Journey Begins</h2>
        </div>

        {/* SVG LASER PATH */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg className="absolute left-1/2 -translate-x-1/2 w-[100px] h-full overflow-visible" viewBox={`0 0 100 ${TOTAL_HEIGHT}`} preserveAspectRatio="none">
             <defs>
               <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                 <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                 <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
               </filter>
               <linearGradient id="pathGradient" x1="0" y1="0" x2="0" y2="1">
                 <stop offset="0%" stopColor="#6366f1" />
                 <stop offset="50%" stopColor="#c084fc" />
                 <stop offset="100%" stopColor="#f472b6" />
               </linearGradient>
             </defs>
             <path d={generateWindingPath()} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
             <motion.path d={generateWindingPath()} fill="none" stroke="url(#pathGradient)" strokeWidth="3" filter="url(#glow)" style={{ pathLength: scrollYProgress }} />
          </svg>
        </div>

        {/* MEMORY NODES */}
        <div className="space-y-32">
          <AnimatePresence>
            {memories.map((memory, index) => (
              <MemoryNode key={memory.id} data={memory} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* TO BE CONTINUED (Static Footer) */}
        <div className="relative z-[50] flex flex-col items-center mt-40 pb-20">
           <div className="w-px h-24 bg-gradient-to-b from-lilac-glow/50 to-transparent mb-8" />
           <div 
             className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full select-none"
             style={{ transform: "translateZ(10px)" }}
           >
             <div className="absolute inset-0 bg-white/5 border border-white/10 backdrop-blur-md rounded-full group-hover:bg-white/10 transition-colors" />
             <div className="relative z-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-white">
               <span>To Be Continued</span>
               <ChevronRight size={14} className="text-lilac-glow group-hover:translate-x-1 transition-transform" />
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}