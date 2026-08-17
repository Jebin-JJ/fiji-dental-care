/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export function FloatingTooth({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-float-1 pointer-events-none select-none ${className}`}>
      <svg
        className="w-16 h-16 md:w-24 md:h-24 text-accent/25 dark:text-accent/15 drop-shadow-[0_10px_15px_rgba(201,166,107,0.15)]"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2C9.5 2 7 3.5 6 6c-0.8 2-0.5 5-0.5 7 0 2.5 0.5 4.5 1.5 6 1 1.5 2.5 2 3.5 2 0.8 0 1.5-0.4 2-1 0.5 0.6 1.2 1 2 1 1 0 2.5-0.5 3.5-2 1-1.5 1.5-3.5 1.5-6 0-2 0.3-5-0.5-7-1-2.5-3.5-4-6-4zm-2.5 16.5c-0.6 0-1-0.4-1-1 0-0.6 0.4-1 1-1s1 0.4 1 1-0.4 1-1 1zm5 0c-0.6 0-1-0.4-1-1 0-0.6 0.4-1 1-1s1 0.4 1 1-0.4 1-1 1zm1-4.5c-0.8 0-1.5-0.7-1.5-1.5 0-2-1-3-2-3s-2 1-2 3c0 0.8-0.7 1.5-1.5 1.5S4 13.3 4 12.5c0-3 1.5-5.5 4-6.5C9 5.5 10.5 5 12 5s3 0.5 4 1c2.5 1 4 3.5 4 6.5 0 0.8-0.7 1.5-1.5 1.5z" />
      </svg>
    </div>
  );
}

export function FloatingImplant({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-float-2 pointer-events-none select-none ${className}`}>
      <svg
        className="w-16 h-16 md:w-24 md:h-24 text-accent/25 dark:text-accent/15 drop-shadow-[0_10px_15px_rgba(201,166,107,0.15)]"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Abstract luxury implant post and crown SVG */}
        <rect x="10" y="8" width="4" height="10" rx="1" />
        <line x1="8" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="16" x2="16" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 2C9.5 2 8 3.5 8 5.5V8h8V5.5C16 3.5 14.5 2 12 2z" />
        <path d="M10 18l2 3.5 2-3.5h-4z" />
      </svg>
    </div>
  );
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate simple random background dots
    const generated = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 5
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-accent/15 dark:bg-accent/10 animate-float-3"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.size * 3 + 6}s`
          }}
        />
      ))}
    </div>
  );
}

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
}

export function MouseTiltContainer({ children, className = "" }: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Setup smooth spring animation for parallax/tilt movement
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    
    // Normalize coordinates from -0.5 to 0.5
    x.set((mouseX / width) - 0.5);
    y.set((mouseY / height) - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
export default FloatingParticles;
