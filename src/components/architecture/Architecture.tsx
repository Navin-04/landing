'use client';

import React, { forwardRef, useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { cn } from '@/lib/utils';
import { fadeInUp, staggerContainer, defaultViewport } from '@/lib/animations';

// Circle component for each layer
const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode; isActive?: boolean }
>(({ className, children, isActive }, ref) => {
  return (
    <motion.div
      ref={ref}
      animate={{
        scale: isActive ? 1.15 : 1,
      }}
      transition={{
        duration: 0.3,
        ease: 'easeOut',
      }}
      className={cn(
        "z-10 flex size-16 md:size-20 items-center justify-center rounded-full border-2 border-gray-200 bg-white p-4 shadow-[0_0_20px_-12px_rgba(0,0,0,0.3)] transition-shadow",
        isActive && "shadow-[0_0_30px_-5px_rgba(0,123,255,0.5)] border-[#007BFF]",
        className
      )}
    >
      {children}
    </motion.div>
  );
});

Circle.displayName = "Circle";

const layers = [
  {
    number: '01',
    name: 'Surface',
    subtitle: 'Hardware Enclaves',
    icon: (
      <svg className="w-8 h-8 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
  {
    number: '02',
    name: 'Intelligence',
    subtitle: 'Behavioral Analysis',
    icon: (
      <svg className="w-8 h-8 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    number: '03',
    name: 'Crypto',
    subtitle: 'Post-Quantum Core',
    icon: (
      <svg className="w-8 h-8 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    number: '04',
    name: 'Edge',
    subtitle: 'Universal Registry',
    icon: (
      <svg className="w-8 h-8 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Architecture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Animation cycle - beam travels through layers
  useEffect(() => {
    const cycleDuration = 8000; // Total cycle duration in ms (slowed down)
    const layerDuration = cycleDuration / layers.length; // 2 seconds per layer
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = prev + 1;
        if (next >= layers.length) {
          return 0;
        }
        return next;
      });
    }, layerDuration);

    // Start the first layer
    setActiveIndex(0);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="architecture" className="relative py-24 overflow-hidden">
      {/* Blue glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#007BFF]/5 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-20"
        >
          <motion.div variants={fadeInUp} className="section-label mb-6">
            <span>⚙️ System Architecture</span>
          </motion.div>
          
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Engineered for absolute trust.
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            A defense-in-depth model that protects every identity transaction with hardware-grade certainty.
          </motion.p>
        </motion.div>

        {/* Animated Architecture Layers */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <div
            ref={containerRef}
            className="relative flex w-full items-center justify-center py-16"
          >
            <div className="flex w-full max-w-4xl items-center justify-between gap-4 md:gap-8">
              {layers.map((layer, index) => (
                <div key={layer.number} className="flex flex-col items-center gap-4">
                  <Circle
                    ref={(el) => { circleRefs.current[index] = el; }}
                    isActive={activeIndex === index}
                  >
                    {layer.icon}
                  </Circle>
                  
                  {/* Layer Info */}
                  <div className="text-center">
                    <div className="text-gray-500 text-xs font-medium mb-1">
                      LAYER {layer.number}
                    </div>
                    <h3 className="text-gray-900 font-bold text-sm md:text-base mb-0.5">
                      {layer.name}
                    </h3>
                    <p className="text-gray-500 text-xs hidden md:block">
                      {layer.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Animated Beams connecting layers */}
            {layers.slice(0, -1).map((_, index) => (
              <AnimatedBeam
                key={index}
                containerRef={containerRef}
                fromRef={{ current: circleRefs.current[index] }}
                toRef={{ current: circleRefs.current[index + 1] }}
                duration={4}
                delay={index * 0.5}
                pathColor="#e5e7eb"
                pathWidth={2}
                pathOpacity={0.5}
                gradientStartColor="#007BFF"
                gradientStopColor="#00C8FF"
              />
            ))}
          </div>
        </motion.div>

        {/* Legend / Info Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
        >
          {layers.map((layer, index) => (
            <motion.div
              key={layer.number}
              variants={fadeInUp}
              className={cn(
                "glass-card p-4 text-center transition-all duration-300",
                activeIndex === index && "border-[#007BFF]/30 shadow-lg"
              )}
            >
              <div className="text-[#007BFF] font-bold text-2xl mb-1">
                {layer.number}
              </div>
              <h4 className="text-gray-900 font-semibold text-sm mb-1">
                {layer.name}
              </h4>
              <p className="text-gray-500 text-xs">
                {layer.subtitle}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
