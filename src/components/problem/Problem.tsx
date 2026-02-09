'use client';

import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, defaultViewport } from '@/lib/animations';

const passwordWorldStats = [
  { text: '60% of data breaches involve weak credentials', icon: '→' },
  { text: '$70 average cost per password reset', icon: '→' },
  { text: '30+ passwords per user to remember', icon: '→' },
  { text: '42% of users reuse passwords across sites', icon: '→' },
  { text: '15% of help desk calls are password-related', icon: '→' },
];

const emAuthWorldStats = [
  { text: 'Zero passwords to remember or manage', icon: '✓' },
  { text: '$0 password reset cost—no resets needed', icon: '✓' },
  { text: 'One biometric gesture per authentication', icon: '✓' },
  { text: 'Unique cryptographic keys per service', icon: '✓' },
  { text: '60% reduction in help desk volume', icon: '✓' },
];

export default function Problem() {
  return (
    <section id="problem" className="relative py-24">
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#00C8FF]">
              The $80 Billion Problem
            </span>
          </motion.h2>
          
          <motion.p 
            variants={fadeInUp}
            className="text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Traditional password-based authentication costs enterprises $80 billion annually in breaches, 
            help desk calls, and lost productivity. The average user manages 30+ passwords, 
            leading to dangerous shortcuts like reuse and weak credentials. It&apos;s time for a fundamental shift.
          </motion.p>
        </motion.div>

        {/* Comparison Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Password World */}
          <motion.div
            variants={fadeInLeft}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">Password World</h3>
                <p className="text-gray-500 text-sm">STANDARD PASSWORDS</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {passwordWorldStats.map((stat, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 text-gray-600"
                >
                  <span className="text-red-500 mt-0.5">{stat.icon}</span>
                  <span className="text-sm">{stat.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* EmAuth World */}
          <motion.div
            variants={fadeInRight}
            className="glass-card p-8 border-[#007BFF]/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#007BFF]" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">EmAuth World</h3>
                <p className="text-[#007BFF] text-sm">PASSWORDLESS REBORN</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {emAuthWorldStats.map((stat, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 text-gray-600"
                >
                  <span className="text-green-500 mt-0.5">{stat.icon}</span>
                  <span className="text-sm">{stat.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
