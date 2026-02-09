'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, defaultViewport } from '@/lib/animations';

const certifications = [
  { name: 'SOC 2', type: 'Type II', icon: '🛡️' },
  { name: 'ISO 27001', type: 'Certified', icon: '✓' },
  { name: 'GDPR', type: 'Compliant', icon: '🇪🇺' },
  { name: 'HIPAA', type: 'Compliant', icon: '🏥' },
  { name: 'PCI DSS', type: 'Level 1', icon: '💳' },
  { name: 'FedRAMP', type: 'Authorized', icon: '🏛️' },
];

const securityFeatures = [
  {
    title: 'Zero Trust by Design',
    description: 'Every request is verified. No implicit trust for any user, device, or network.',
  },
  {
    title: 'End-to-End Encryption',
    description: 'All data encrypted in transit and at rest using AES-256 and TLS 1.3.',
  },
  {
    title: 'Hardware Security Modules',
    description: 'Cryptographic keys stored in FIPS 140-2 Level 3 certified HSMs.',
  },
  {
    title: 'Continuous Security Audits',
    description: 'Regular penetration testing by leading security firms with public reports.',
  },
];

export default function Security() {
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
          <motion.div variants={fadeInUp} className="section-label mb-6">
            <span>🔐 Security & Compliance</span>
          </motion.div>
          
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Enterprise-grade security,
            <br />
            <span className="text-gray-600">zero compromise.</span>
          </motion.h2>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card p-6 text-center"
            >
              <div className="text-2xl mb-2">{cert.icon}</div>
              <div className="text-gray-900 font-bold">{cert.name}</div>
              <div className="text-gray-500 text-sm">{cert.type}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Security Features */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid md:grid-cols-2 gap-6"
        >
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card p-6 flex gap-4"
            >
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
              <div>
                <h3 className="text-gray-900 font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
