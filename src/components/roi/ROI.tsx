'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, fadeInRight, staggerContainer, defaultViewport } from '@/lib/animations';

export default function ROI() {
  const [users, setUsers] = useState(50000);
  const [fraudRate, setFraudRate] = useState(0.8);
  const [savings, setSavings] = useState(59500);
  const [displayedSavings, setDisplayedSavings] = useState(0);

  // Calculate savings based on inputs
  useEffect(() => {
    const baseSavings = users * 0.7; // $0.70 per user saved
    const fraudSavings = users * (fraudRate / 100) * 50; // $50 per prevented fraud
    const helpDeskSavings = users * 0.12; // $0.12 per user in support savings
    const totalSavings = Math.round(baseSavings + fraudSavings + helpDeskSavings);
    setSavings(totalSavings);
  }, [users, fraudRate]);

  // Animate savings counter
  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = savings / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= savings) {
        setDisplayedSavings(savings);
        clearInterval(timer);
      } else {
        setDisplayedSavings(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [savings]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section className="relative py-24">
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <motion.div variants={fadeInUp} className="section-label mb-6">
              <span>📊 ROI Analyzer</span>
            </motion.div>
            
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            >
              The cost of
              <br />
              <span className="text-gray-600">legacy is high.</span>
            </motion.h2>
            
            <motion.p 
              variants={fadeInUp}
              className="text-gray-600 text-lg mb-8"
            >
              Stop paying for support tickets and fraud. Calculate exactly how much you can reclaim with EmAuth.
            </motion.p>

            {/* Sliders */}
            <motion.div variants={fadeInUp} className="space-y-8">
              {/* Users Slider */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Monthly Active Users</span>
                  <span className="text-[#007BFF] font-semibold">{users.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="500000"
                  step="1000"
                  value={users}
                  onChange={(e) => setUsers(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#007BFF]"
                />
              </div>

              {/* Fraud Rate Slider */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Current Fraud Rate</span>
                  <span className="text-[#007BFF] font-semibold">{fraudRate}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="5"
                  step="0.1"
                  value={fraudRate}
                  onChange={(e) => setFraudRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#007BFF]"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Savings Card */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <div className="glass-card p-8 text-center border-[#007BFF]/20">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#00C8FF] flex items-center justify-center">
                <span className="text-white text-2xl">$</span>
              </div>
              
              <div className="text-gray-500 text-sm uppercase tracking-wider mb-2">
                Projected Annual Savings
              </div>
              
              <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                {formatCurrency(displayedSavings)}
              </div>
              
              <div className="text-green-500 text-sm mb-8">
                ↑ 98% improvement in COGs
              </div>
              
              <button className="w-full py-3 px-6 bg-[#007BFF] text-white font-semibold rounded-lg hover:bg-[#0062CC] transition-colors">
                Claim Your Savings
              </button>
            </div>

            {/* Bar Chart */}
            <div className="mt-8 glass-card p-6">
              <div className="flex justify-between items-end h-40 gap-8">
                {/* Traditional Auth Bar */}
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gray-400 rounded-t" style={{ height: '100%' }} />
                  <div className="text-xs text-gray-500 mt-2 text-center">Annual Cost</div>
                  <div className="text-xs text-gray-600">Traditional Auth</div>
                </div>
                
                {/* EmAuth Bar */}
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-[#007BFF] rounded-t" style={{ height: '40%' }} />
                  <div className="text-xs text-gray-500 mt-2 text-center">Annual Cost</div>
                  <div className="text-xs text-[#007BFF]">EmAuth</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
