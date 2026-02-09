'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, fadeInLeft, staggerContainer, tabContentVariants, defaultViewport } from '@/lib/animations';

const tabs = ['REACT', 'RUST', 'SWIFT (iOS)'];

const codeExamples = {
  REACT: `// Client-side Biometric Auth
import { useAuth } from "@emauth/react";

export function Login() {
  const { auth } = useAuth.useSession();
  
  const handleAuth = async () => {
    const { session } = await auth.verify();
    console.log("Logged in:", session.user.id);
  };

  return <button onClick={handleAuth}>Verify Identity</button>;
}`,
  RUST: `// Server-side Token Verification
use emauth::verify_token;

async fn authenticate(token: &str) -> Result<User, AuthError> {
    let claims = verify_token(token, &config).await?;
    let user = User::from_claims(claims)?;
    
    Ok(user)
}`,
  'SWIFT (iOS)': `// iOS Biometric Authentication
import EmAuthSDK

class AuthManager {
    func authenticate() async throws -> Session {
        let result = try await EmAuth.shared.verify(
            biometric: .faceId,
            fallback: .devicePasscode
        )
        return result.session
    }
}`,
};

export default function Developer() {
  const [activeTab, setActiveTab] = useState('REACT');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExamples[activeTab as keyof typeof codeExamples]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developers" className="relative py-24">
      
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
              <span>#️⃣ Developer Experience</span>
            </motion.div>
            
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            >
              One SDK.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#00C8FF]">
                Infinite possibilities.
              </span>
            </motion.h2>
            
            <motion.p 
              variants={fadeInUp}
              className="text-gray-600 text-lg mb-8"
            >
              Stop stitching together auth systems. EmAuth provides a single API for biometric, hardware, and intent-based identity across every platform.
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap gap-4"
            >
              <a href="#" className="text-[#007BFF] hover:text-[#0062CC] transition-colors font-medium">
                API Docs
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                SDKs
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                Changelog
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - Code Block */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <div className="glass-card overflow-hidden border border-gray-200">
              {/* Tab Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
                <div className="flex gap-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                        activeTab === tab
                          ? 'bg-[#007BFF]/10 text-[#007BFF]'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={handleCopy}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  title="Copy code"
                >
                  {copied ? (
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Code Content */}
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeTab}
                  variants={tabContentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="p-6 text-sm font-mono leading-relaxed overflow-x-auto bg-gray-900"
                >
                  <code className="text-gray-300">
                    {codeExamples[activeTab as keyof typeof codeExamples]}
                  </code>
                </motion.pre>
              </AnimatePresence>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <span>▶</span>
                  <span>Playground Output</span>
                </div>
                <button className="px-4 py-1.5 bg-[#007BFF] hover:bg-[#0062CC] text-white text-sm font-medium rounded transition-colors">
                  Execute
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
