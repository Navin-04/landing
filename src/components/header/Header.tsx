'use client';

import PillNav, { PillNavItem } from './PillNav';

const navItems: PillNavItem[] = [
  { label: 'Problem', href: '#problem' },
  { label: 'Features', href: '#features' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Developers', href: '#developers' },
  { label: 'Industries', href: '#industries' },
];

export default function Header() {
  return (
    <PillNav
      logo={
        <div className="w-full h-full rounded-full bg-gradient-to-br from-[#007BFF] to-[#00C8FF] flex items-center justify-center">
          <span className="text-white font-bold text-sm">E</span>
        </div>
      }
      logoHref="/"
      items={navItems}
      className="custom-nav"
      ease="power2.out"
      baseColor="rgba(255, 255, 255, 0.95)"
      pillColor="#1f2937"
      hoveredPillTextColor="#ffffff"
      pillTextColor="#ffffff"
      initialLoadAnimation={true}
    />
  );
}
