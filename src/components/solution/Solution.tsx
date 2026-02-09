'use client';

import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, defaultViewport } from '@/lib/animations';

const legacyFeatures = [
  {
    icon: '⚠️',
    title: 'The 1205 Fatigue',
    description: 'Complex passwords and SMS OTPs lead to 15% drop-off rates.',
  },
  {
    icon: '🔓',
    title: 'Credential Theft',
    description: '81% of breaches involve stolen or reused passwords.',
  },
  {
    icon: '🔧',
    title: 'Maintenance Hell',
    description: 'Forgot password resets account for 40% of helpdesk costs.',
  },
];

const emAuthFeatures = [
  {
    icon: '⚡',
    title: 'The <2s Flow',
    description: 'Biometric verify in milliseconds. Native, fast, and frictionless.',
  },
  {
    icon: '🛡️',
    title: 'Phishing Immune',
    description: 'Hardware-bound private keys never leave the secure enclave.',
  },
  {
    icon: '✅',
    title: 'Zero Support Load',
    description: 'Users manage their identity via trusted devices seamlessly.',
  },
];

export default function Solution() {
  return (
    <section className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Breaking the cycle
            <br />
            <span className="text-gray-600">of legacy identity.</span>
          </motion.h2>
        </motion.div>

        {/* Comparison Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid md:grid-cols-2 gap-12"
        >
          {/* Legacy Era */}
          <motion.div variants={fadeInLeft}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">Legacy Era</h3>
                <p className="text-gray-500 text-sm">STANDARD PASSWORDS</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {legacyFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className="glass-card p-6 transition-all hover:border-red-500/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h4 className="text-gray-900 font-semibold mb-1">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* EmAuth Era */}
          <motion.div variants={fadeInRight}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-3 h-3 rounded-full bg-[#007BFF]" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">EmAuth Era</h3>
                <p className="text-[#007BFF] text-sm">PASSWORDLESS REBORN</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {emAuthFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className="glass-card p-6 transition-all hover:border-[#007BFF]/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h4 className="text-gray-900 font-semibold mb-1">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Compare Features CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-4">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white"
                />
              ))}
            </div>
            <span className="text-gray-600">+500</span>
            <button className="text-[#007BFF] hover:text-[#0062CC] transition-colors font-medium flex items-center gap-2">
              Compare Features
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
