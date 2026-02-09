'use client';

export default function GradientBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-white overflow-hidden">
      {/* Gradient Orbs - Stream-style light theme glow effects */}
      
      {/* Top-right blue orb */}
      <div 
        className="absolute -top-40 -right-40 w-[800px] h-[800px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(0,123,255,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      
      {/* Bottom-left cyan orb */}
      <div 
        className="absolute -bottom-40 -left-40 w-[700px] h-[700px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(0,200,255,0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      
      {/* Center-left purple orb */}
      <div 
        className="absolute top-1/2 -left-20 w-[500px] h-[500px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(107,92,255,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      
      {/* Top-center subtle teal glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,229,196,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px'
        }}
      />
    </div>
  );
}
