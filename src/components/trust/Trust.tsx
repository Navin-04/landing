'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, defaultViewport } from '@/lib/animations';

import Counter from '@/components/common/Counter';

const logos = [
  { name: 'TechCorp', width: 100 },
  { name: 'SecureBank', width: 110 },
  { name: 'HealthPlus', width: 95 },
  { name: 'CloudScale', width: 105 },
  { name: 'FinanceAI', width: 100 },
  { name: 'DataShield', width: 90 },
];

const metrics = [
  { value: 50, label: 'Users Protected', suffix: 'M+', decimals: 0 },
  { value: 99.99, label: 'Uptime SLA', suffix: '%', decimals: 2 },
  { value: 100, label: 'Security Score', suffix: '/100', decimals: 0 },
];

export default function Trust() {
  return (
    <section className="relative py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Client Logos */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-16"
        >
          <motion.p 
            variants={fadeInUp}
            className="text-gray-500 text-sm uppercase tracking-wider mb-8"
          >
            Trusted by industry leaders
          </motion.p>
          
          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
          >
            {logos.map((logo) => (
              <div 
                key={logo.name}
                className="group relative"
              >
                {/* Placeholder logo */}
                <div 
                  className="h-8 flex items-center justify-center text-gray-500 font-semibold text-lg tracking-wider transition-colors group-hover:text-gray-700"
                  style={{ width: logo.width }}
                >
                  {logo.name}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              variants={fadeInUp}
              custom={index}
              className="text-center p-8 rounded-xl glass-card"
            >
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 flex justify-center items-baseline gap-1">
                <Counter 
                  value={metric.value} 
                  decimals={metric.decimals}
                />
                <span className="text-[#00C8FF]">{metric.suffix}</span>
              </div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
