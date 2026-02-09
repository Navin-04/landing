'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, cardVariants, defaultViewport } from '@/lib/animations';

const industries = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    title: 'FinTech & Banking',
    description: 'Achieve IAL3 identity assurance while reducing credential stuffing to near-zero levels.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Digital Health',
    description: 'Secure HIPAA-compliant patient access with hardware-backed biometric verification.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: 'E-Commerce',
    description: 'Boost conversion by 15% with native, one-tap biometric checkout experiences.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Critical Infra',
    description: 'Secure physical and digital access points with unified, quantum-safe credentials.',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mb-12"
        >
          <motion.div variants={fadeInUp} className="section-label mb-6">
            <span>🏢 Enterprise Deployment</span>
          </motion.div>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <motion.h2 
                variants={fadeInUp}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              >
                Built for every
                <br />
                <span className="text-gray-600">critical industry.</span>
              </motion.h2>
              
              <motion.p 
                variants={fadeInUp}
                className="text-gray-600 text-lg max-w-xl"
              >
                EmAuth provides vertical-specific compliance layers for highly regulated environments.
              </motion.p>
            </div>
            
            <motion.div variants={fadeInUp}>
              <button className="btn-secondary">
                Explore Verticals
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Industry Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className="glass-card p-6 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200 flex items-center justify-center text-gray-600 group-hover:text-[#007BFF] transition-colors mb-4">
                {industry.icon}
              </div>
              
              <h3 className="text-gray-900 font-bold text-lg mb-2">
                {industry.title}
              </h3>
              
              <p className="text-gray-600 text-sm">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
