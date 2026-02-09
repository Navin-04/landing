'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, layerVariants, defaultViewport } from '@/lib/animations';

const layers = [
  {
    number: '01',
    name: 'Surface',
    subtitle: 'Hardware Enclaves',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
  {
    number: '02',
    name: 'Intelligence',
    subtitle: 'Behavioral Analysis',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    number: '03',
    name: 'Crypto',
    subtitle: 'Post-Quantum Core',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    number: '04',
    name: 'Edge',
    subtitle: 'Universal Registry',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Architecture() {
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

        {/* Architecture Layers */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {layers.map((layer, index) => (
            <motion.div
              key={layer.number}
              variants={layerVariants}
              custom={index}
              className="relative group"
            >
              <div className="glass-card p-6 text-center transition-all duration-300 hover:border-[#007BFF]/30 card-hover">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center text-[#007BFF] group-hover:text-[#0062CC] transition-colors">
                  {layer.icon}
                </div>
                
                {/* Layer Number */}
                <div className="text-gray-500 text-sm font-medium mb-2">
                  LAYER {layer.number}
                </div>
                
                {/* Layer Name */}
                <h3 className="text-gray-900 font-bold text-lg mb-1">
                  {layer.name}
                </h3>
                
                {/* Subtitle */}
                <p className="text-gray-500 text-sm">
                  {layer.subtitle}
                </p>
              </div>

              {/* Connection line (except last) */}
              {index < layers.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-[#007BFF]/50 to-transparent" />
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Connection lines for mobile */}
        <div className="md:hidden flex justify-center my-8">
          <div className="w-px h-12 bg-gradient-to-b from-[#007BFF]/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
