"use client";

import React, { useRef, useState, useEffect } from "react";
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
// 1. Physics Engine: Optimized 3D Tilt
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

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);
  
  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative perspective-1000 ${className}`}
    >
      <motion.div
        style={{ transformStyle: "preserve-3d" }}
        className="relative z-10 h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// ---------------------------------------------------------
// 2. Environment: Performance Optimized Background
// ---------------------------------------------------------
const ParallaxSpace = () => {
  const { scrollY } = useScroll();
  
  const yBack = useTransform(scrollY, [0, 8000], [0, 400]);
  const yMid = useTransform(scrollY, [0, 8000], [0, 800]);
  const yFore = useTransform(scrollY, [0, 8000], [0, 1500]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
       {/* Static Gradient Layer */}
       <div className="absolute inset-0 bg-gradient-to-b from-[#050212] via-[#0D0225] to-[#050212]" />
       
       {/* Optimized Nebulas */}
       <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-900/10 blur-[100px] mix-blend-screen will-change-transform" />
       <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-rose-900/5 blur-[100px] mix-blend-screen will-change-transform" />

       {/* Optimized Film Grain */}
       <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" 
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
       />

       {/* GPU Accelerated Stars */}
       <motion.div style={{ y: yBack }} className="absolute inset-0 opacity-40 will-change-transform">
         <div className="absolute top-[10%] left-[20%] w-[1px] h-[1px] bg-white rounded-full" />
         <div className="absolute top-[40%] right-[30%] w-[1px] h-[1px] bg-white rounded-full" />
       </motion.div>

       <motion.div style={{ y: yMid }} className="absolute inset-0 opacity-60 will-change-transform">
         <div className="absolute top-[20%] right-[15%] w-[2px] h-[2px] bg-indigo-200/50 rounded-full" />
         <div className="absolute top-[60%] left-[10%] w-[2px] h-[2px] bg-rose-200/50 rounded-full" />
       </motion.div>

       <motion.div style={{ y: yFore }} className="absolute inset-0 opacity-20 will-change-transform">
          <div className="absolute top-[30%] left-[50%] w-[3px] h-[3px] bg-white/50 rounded-full" />
          <div className="absolute top-[70%] right-[40%] w-[3px] h-[3px] bg-white/50 rounded-full" />
       </motion.div>

       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
};

// ---------------------------------------------------------
// 3. Component: Memory Node (Fixed Padding)
// ---------------------------------------------------------
const MemoryNode = ({ data, index }: { data: Memory; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative z-20 flex w-full items-center ${isEven ? "justify-start" : "justify-end"}`}>
      
      {/* CARD SIDE */}
      <div className={`w-full md:w-[48%] ${isEven ? "md:mr-auto" : "md:ml-auto"}`}>
        <TiltCard>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="
              group relative 
              /* Top padding keeps text from hitting the edge */
              p-8 pt-16 md:p-14 md:pt-24
              flex flex-col justify-start
              rounded-3xl 
              backdrop-blur-xl 
              bg-white/[0.02]
              border border-white/[0.05] 
              shadow-2xl
              hover:border-white/[0.1]
              transition-colors duration-500 cursor-default
              text-center md:text-left
            "
          >
            {/* Header - Date/Location */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 mb-8 opacity-60 border-b border-white/[0.08] pb-6 mx-auto md:mx-0">
               <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-lilac-glow/80">
                 <Calendar size={11} /> {data.date}
               </div>
               <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-lilac-glow/80">
                 <MapPin size={11} /> {data.location}
               </div>
            </div>

            {/* Title */}
            <h3 className="text-3xl md:text-5xl font-serif italic text-white/95 mb-6 leading-tight drop-shadow-lg">
              {data.title}
            </h3>

            {/* Note */}
            {data.note && (
              <p className="text-base md:text-lg font-sans text-indigo-100/70 font-light leading-loose tracking-wide max-w-lg mx-auto md:mx-0">
                {data.note}
              </p>
            )}
          </motion.div>
        </TiltCard>
      </div>

      {/* CENTER NODE */}
      <div className={`absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex justify-center z-30`}>
         <motion.div 
           initial={{ scale: 0 }}
           whileInView={{ scale: 1 }}
           viewport={{ once: true }}
           className="relative w-4 h-4"
         >
            <div className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_white]" />
            <div className="absolute inset-[-4px] rounded-full bg-lilac-glow blur-sm opacity-50" />
         </motion.div>
      </div>

    </div>
  );
};

// ---------------------------------------------------------
// 4. Main AdventureMap Orchestrator
// ---------------------------------------------------------
export default function AdventureMap() {
  const { memories } = useMemoryStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false); // <--- SCREEN SIZE STATE

  // 1. Detect Screen Size
  useEffect(() => {
    const checkMobile = () => {
      // 768px is the standard md breakpoint
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile(); // Run once on mount
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const ITEM_HEIGHT = 300; 
  const TOTAL_HEIGHT = Math.max(800, memories.length * ITEM_HEIGHT + 1200);

  const generateWindingPath = () => {
    // 1. Start at the top center
    let path = `M 50 0 L 50 100 `; 

    memories.forEach((_, i) => {
      // Define the vertical segment for this memory
      const startY = 100 + i * ITEM_HEIGHT;
      const endY = 100 + (i + 1) * ITEM_HEIGHT;

      // 2. "Slalom" Logic: 
      const isEven = i % 2 === 0;
      
      // DYNAMIC CONTROL POINTS
      // Desktop: -500 / 600 (Your preferred wide arc)
      // Mobile: -20 / 120 (Tighter fit for phones)
      let controlX;
      if (isMobile) {
          controlX = isEven ? -320 : 420;
      } else {
          controlX = isEven ? -500 : 600;
      }
      
      /**
       * C (Cubic Bezier):
       * Control Point 1: Pulls horizontally from the start (widens the turn)
       * Control Point 2: Pulls horizontally from the end (keeps it wide)
       * End Point: Lands back at x=50 (center) strictly for the gap crossing
       */
      path += `C ${controlX} ${startY}, ${controlX} ${endY}, 50 ${endY} `;
    });

    // 3. Final tail
    path += `L 50 ${TOTAL_HEIGHT}`;
    return path;
  };

  return (
    <section ref={containerRef} className="relative w-full min-h-screen py-40">
      <ParallaxSpace />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        {/* START MARKER */}
        <div className="flex flex-col items-center mb-64">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="relative w-5 h-5 bg-white rounded-full shadow-[0_0_30px_white]">
            <div className="absolute inset-0 bg-lilac-glow blur-lg opacity-60 animate-pulse" />
          </motion.div>
          <h2 className="mt-10 font-serif italic text-5xl text-white/90 drop-shadow-lg">The Journey Begins</h2>
        </div>

        {/* SVG LASER PATH */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <svg 
            className="absolute left-1/2 -translate-x-1/2 w-[100px] h-full overflow-visible" 
            viewBox={`0 0 100 ${TOTAL_HEIGHT}`} 
            preserveAspectRatio="none"
          >
             <defs>
               <linearGradient id="pathGradient" x1="0" y1="0" x2="0" y2="1">
                 <stop offset="0%" stopColor="#818cf8" />
                 <stop offset="50%" stopColor="#c084fc" />
                 <stop offset="100%" stopColor="#f472b6" />
               </linearGradient>
               {/* Static Blur for the background track only */}
               <filter id="staticGlow" x="-50%" y="-50%" width="200%" height="200%">
                 <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                 <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
               </filter>
             </defs>

             {/* 1. Static Glowing Track */}
             <path 
               d={generateWindingPath()} 
               fill="none" 
               stroke="rgba(255,255,255,0.1)" 
               strokeWidth="4" 
               filter="url(#staticGlow)" 
             />

             {/* 2. Sharp Moving Laser */}
             <motion.path 
                d={generateWindingPath()} 
                fill="none" 
                stroke="url(#pathGradient)" 
                strokeWidth="2" 
                style={{ pathLength: scrollYProgress }} 
             />
          </svg>
        </div>

        {/* MEMORY NODES */}
        <div className="space-y-96"> 
          <AnimatePresence>
            {memories.map((memory, index) => (
              <MemoryNode key={memory.id} data={memory} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* TO BE CONTINUED */}
        <div className="relative z-[50] flex flex-col items-center mt-[600px] pb-64">
           <div className="w-px h-64 bg-gradient-to-b from-lilac-glow/50 to-transparent mb-16" />
           <div 
             className="group relative px-12 py-6 bg-transparent overflow-hidden rounded-full select-none"
             style={{ transform: "translateZ(10px)" }}
           >
             <div className="absolute inset-0 bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-full group-hover:bg-white/[0.08] transition-colors" />
             <div className="relative z-10 flex items-center gap-5 text-sm font-mono uppercase tracking-[0.4em] text-white/80">
               <span>To Be Continued</span>
               <ChevronRight size={16} className="text-lilac-glow group-hover:translate-x-2 transition-transform" />
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}