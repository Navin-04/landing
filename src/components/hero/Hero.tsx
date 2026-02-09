'use client';

import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { fadeInUp, fadeInRight, staggerContainer, floatingAnimation } from '@/lib/animations';
import authAnimation from '@/components/lottie/auth_ani.json';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(100,100,150,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(100,100,150,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Headline */}
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
            >
              EmAuth:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#00C8FF]">
                Passwordless
              </span>
              <br />
              Authentication
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C8FF] to-[#00E5C4]">
                Reborn
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              variants={fadeInUp}
              className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8"
            >
              From MAuthN to EmAuth – witness the evolution of enterprise security. 
              Experience authentication that&apos;s 99% more secure, 60% less expensive, 
              and infinitely more user-friendly than traditional passwords.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <button className="btn-primary">
                Start Free Trial
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="btn-secondary">
                Live Demo
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={fadeInUp}
              className="flex gap-8 justify-center lg:justify-start"
            >
              <div>
                <div className="text-2xl font-bold text-gray-900">99%</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Fraud Reduction</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">1.5s</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Login Speed</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Device Mockup */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="relative hidden lg:block"
          >
            <motion.div
              animate={floatingAnimation}
              className="relative"
            >
              {/* Lottie Authentication Animation */}
              <Lottie 
                animationData={authAnimation}
                loop={true}
                className="w-full max-w-md mx-auto"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
