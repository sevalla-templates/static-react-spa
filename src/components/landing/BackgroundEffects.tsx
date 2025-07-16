
import React from "react";
import { motion } from "framer-motion";

const BackgroundEffects = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Base gradient background with glassmorphism feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-blue-50/80" />
      
      {/* Secondary gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-50/30 via-transparent to-cyan-50/40" />
      
      {/* Large glass orbs with blur and transparency */}
      <motion.div
        className="absolute top-10 left-10 w-[600px] h-[600px] bg-white/20 backdrop-blur-3xl rounded-full border border-white/30 shadow-2xl"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-gradient-to-br from-blue-200/25 to-purple-200/25 backdrop-blur-2xl rounded-full border border-white/40 shadow-xl"
        animate={{
          x: [0, -100, 60, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-gradient-to-r from-cyan-100/20 via-white/15 to-indigo-100/20 backdrop-blur-xl rounded-full border border-white/25 shadow-lg"
        animate={{
          x: [-50, 50, -25, -50],
          y: [-30, 30, -45, -30],
          scale: [1, 1.3, 0.7, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Glass cards floating elements */}
      <motion.div
        className="absolute top-1/4 left-1/3 w-64 h-40 bg-white/15 backdrop-blur-xl rounded-2xl border border-white/30 shadow-2xl"
        animate={{
          rotate: [0, 5, -5, 0],
          y: [0, -20, 10, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-1/4 w-48 h-32 bg-gradient-to-br from-white/20 to-blue-50/20 backdrop-blur-2xl rounded-xl border border-white/25 shadow-xl"
        animate={{
          rotate: [0, -3, 3, 0],
          x: [0, 15, -10, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Geometric glass shapes */}
      <svg 
        className="absolute inset-0 w-full h-full opacity-30" 
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="glassGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="glassGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#faf5ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
          </linearGradient>
          <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4"/>
          </filter>
        </defs>
        
        {/* Glass geometric shapes */}
        <motion.polygon 
          points="200,150 350,100 400,250 250,300" 
          fill="url(#glassGradient1)" 
          stroke="rgba(255,255,255,0.4)" 
          strokeWidth="1"
          filter="url(#blur)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 1 }}
        />
        
        <motion.circle 
          cx="1600" 
          cy="300" 
          r="80" 
          fill="url(#glassGradient2)" 
          stroke="rgba(255,255,255,0.3)" 
          strokeWidth="2"
          filter="url(#blur)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 2 }}
        />
        
        <motion.rect
          x="1400"
          y="700"
          width="120"
          height="80"
          rx="20"
          fill="url(#glassGradient1)"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1"
          filter="url(#blur)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 3 }}
        />
      </svg>
      
      {/* Floating glass particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-white/40 backdrop-blur-sm rounded-full border border-white/50 shadow-lg"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Glass accent lines */}
      <motion.div
        className="absolute top-1/5 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/40 to-transparent backdrop-blur-sm shadow-sm"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 3, delay: 1 }}
      />
      
      <motion.div
        className="absolute bottom-2/5 right-0 h-full w-px bg-gradient-to-b from-transparent via-white/30 to-transparent backdrop-blur-sm shadow-sm"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 3.5, delay: 1.5 }}
      />
      
      {/* Subtle noise texture for glass effect */}
      <div 
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' fill='white'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Glass reflection effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-white/5 to-transparent rounded-br-full pointer-events-none" />
    </div>
  );
};

export default BackgroundEffects;
