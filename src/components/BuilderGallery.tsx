'use client';

import { motion } from 'framer-motion';

const COMMUNITY_BUILDERS = [
  { name: 'Aditya Joshi', role: 'Solana Architect', title: 'Smart Contract Wizard', twitter: '@aditya_sol', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80', badge: '🌴 GOA VIBES' },
  { name: 'Elena Rostova', role: 'AI Researcher', title: 'AI Explorer', twitter: '@elena_ai', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80', badge: '🤖 AI BUILT' },
  { name: 'Vikram Mehta', role: 'Rust Engineer', title: 'Protocol Architect', twitter: '@vikram_rust', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80', badge: '🦀 RUST' },
  { name: 'Sarah Chen', role: 'Frontend Ninja', title: 'Creative Coder', twitter: '@sarah_dev', img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80', badge: '⚡ 10X SHIPPER' }
];

export default function BuilderGallery() {
  return (
    <div className="w-full max-w-6xl mx-auto mt-12 mb-8 z-10">
      <div className="text-center mb-6">
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-hh-yellow uppercase tracking-wide">
          Hall of Goa Builders
        </h3>
        <p className="text-xs sm:text-sm font-mono text-hh-muted mt-1">
          Recent hackers who issued their official Hacker House Goa 2026 Passport
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {COMMUNITY_BUILDERS.map((b, idx) => (
          <motion.div
            key={b.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="p-4 bg-hh-darkgreen border-2 border-hh-yellow shadow-[4px_4px_0_0_#F5C518,8px_8px_0_0_#041A13] flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="relative aspect-square overflow-hidden border border-hh-yellow/40">
                <img src={b.img} alt={b.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 bg-hh-pink text-hh-yellow text-[10px] font-mono font-black px-2 py-0.5 border border-hh-yellow shadow-[2px_2px_0_0_#072A1F]">
                  {b.badge}
                </div>
              </div>

              <div>
                <h4 className="font-serif font-bold text-hh-yellow text-base uppercase leading-tight">{b.name}</h4>
                <p className="font-mono text-xs text-hh-pink font-bold mt-0.5">{b.title}</p>
                <p className="font-mono text-[11px] text-hh-muted mt-1">{b.role}</p>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-hh-yellow/20 flex justify-between items-center text-[10px] font-mono text-hh-yellow/80">
              <span>{b.twitter}</span>
              <span className="text-hh-pink font-bold">VERIFIED 2026</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
