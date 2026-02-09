'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, defaultViewport } from '@/lib/animations';

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 overflow-hidden">
      {/* Blue glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#007BFF]/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col md:flex-row items-center justify-between gap-12"
        >
          {/* Left Content */}
          <div>
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            >
              Secure your next
              <br />
              <span className="gradient-text">million users.</span>
            </motion.h2>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap gap-4 mt-8"
            >
              <button className="btn-primary">
                Start Trial
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="btn-secondary">
                Sales Inquiry
              </button>
            </motion.div>
          </div>

          {/* Right Content - Stats */}
          <motion.div 
            variants={fadeInUp}
            className="flex gap-12"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">1.2s</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Avg. Login</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">60%</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Cost Savings</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
