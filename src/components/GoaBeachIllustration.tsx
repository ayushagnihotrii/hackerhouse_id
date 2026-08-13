'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function GoaBeachIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });

  // Parallax transforms for depth layers
  const skyY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const sunY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const palmY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const waveY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  return (
    <div ref={containerRef} className="w-full relative overflow-hidden" style={{ perspective: '1000px' }}>

      {/* ── Section label ── */}
      <div className="relative z-10 text-center mb-4">
        <span className="inline-block font-mono text-xs font-bold uppercase tracking-[0.3em] text-hh-yellow/60 border border-hh-yellow/20 px-4 py-1.5">
          📍 GOA, INDIA · 28–31 OCT 2026 · BEACH HQ
        </span>
      </div>

      {/* ── Main scene container ── */}
      <div
        className="relative w-full overflow-hidden border-2 border-hh-yellow/30 shadow-[0_0_60px_rgba(245,197,24,0.15),inset_0_0_40px_rgba(11,61,46,0.8)]"
        style={{ height: '520px', background: 'linear-gradient(180deg, #051f14 0%, #0b3d2e 35%, #0d4a37 55%, #093326 100%)' }}
      >

        {/* ══ STARS layer (sky) ══ */}
        <motion.div style={{ y: skyY }} className="absolute inset-0 z-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 1,
                height: Math.random() * 2 + 1,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 40}%`,
                opacity: Math.random() * 0.6 + 0.2,
                animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite alternate`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </motion.div>

        {/* ══ SUN with animated glow + rays ══ */}
        <motion.div
          style={{ y: sunY }}
          className="absolute z-10"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Outer glow ring */}
          <div
            className="absolute rounded-full"
            style={{
              width: 260, height: 260,
              left: '50%', top: '14%',
              transform: 'translateX(-50%)',
              background: 'radial-gradient(circle, rgba(245,197,24,0.25) 0%, rgba(245,197,24,0.08) 50%, transparent 75%)',
              filter: 'blur(12px)',
            }}
          />
          {/* Sun disk */}
          <div
            className="absolute rounded-full"
            style={{
              width: 160, height: 160,
              left: '50%', top: '18%',
              transform: 'translateX(-50%)',
              background: 'radial-gradient(circle at 35% 35%, #ffe97a, #F5C518 50%, #e8a800)',
              boxShadow: '0 0 40px 20px rgba(245,197,24,0.4), 0 0 80px 40px rgba(245,197,24,0.15)',
            }}
          />
          {/* Animated sun rays */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                width: 3,
                height: 55,
                left: '50%',
                top: '18%',
                marginLeft: -1.5,
                marginTop: 80 + 14,
                transformOrigin: '50% -94px',
                transform: `rotate(${i * 30}deg)`,
                background: 'linear-gradient(to bottom, rgba(245,197,24,0.9), transparent)',
                animation: `rayPulse ${2.5 + i * 0.15}s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.2}s`,
                borderRadius: '2px',
              }}
            />
          ))}
        </motion.div>

        {/* ══ HORIZON glow line ══ */}
        <div
          className="absolute z-20 w-full"
          style={{
            top: '52%',
            height: 3,
            background: 'linear-gradient(90deg, transparent 0%, rgba(245,197,24,0.6) 20%, rgba(245,197,24,0.9) 50%, rgba(245,197,24,0.6) 80%, transparent 100%)',
            filter: 'blur(1px)',
            boxShadow: '0 0 20px rgba(245,197,24,0.5)',
          }}
        />

        {/* ══ OCEAN – 3 animated wave layers ══ */}
        <motion.div style={{ y: waveY }} className="absolute z-20 w-full" style={{ bottom: '22%' }}>
          {/* Deep water */}
          <div
            style={{
              height: 130,
              background: 'linear-gradient(180deg, #0a2e3d 0%, #0d3a4a 40%, #0f4255 100%)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Wave 1 — slowest / darkest */}
            <svg className="absolute top-0 left-0 w-full" style={{ animation: 'waveDrift 8s linear infinite' }} viewBox="0 0 1440 60" preserveAspectRatio="none" height="60">
              <path d="M0,30 C240,0 480,60 720,30 C960,0 1200,60 1440,30 L1440,0 L0,0 Z" fill="rgba(11,61,46,0.9)" />
            </svg>
            {/* Wave 2 — medium */}
            <svg className="absolute top-0 left-0 w-full" style={{ animation: 'waveDrift 5s linear infinite reverse', animationDelay: '-2s' }} viewBox="0 0 1440 50" preserveAspectRatio="none" height="50">
              <path d="M0,25 C360,5 720,45 1080,25 C1260,15 1380,35 1440,25 L1440,0 L0,0 Z" fill="rgba(10,46,61,0.7)" />
            </svg>
            {/* Wave 3 — fastest / lightest foam */}
            <svg className="absolute top-0 left-0 w-full" style={{ animation: 'waveDrift 3.5s linear infinite', animationDelay: '-1s' }} viewBox="0 0 1440 40" preserveAspectRatio="none" height="40">
              <path d="M0,20 C180,5 360,35 540,20 C720,5 900,35 1080,20 C1260,5 1380,30 1440,20 L1440,0 L0,0 Z" fill="rgba(15,90,110,0.5)" />
            </svg>
            {/* Shimmer glint on water */}
            <div className="absolute inset-0" style={{
              background: 'repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(245,197,24,0.04) 41px, transparent 42px)',
              animation: 'shimmer 4s linear infinite',
            }} />
          </div>
        </motion.div>

        {/* ══ FOAM / BREAKING WAVE edge ══ */}
        <div className="absolute z-25 w-full" style={{ bottom: '30.5%' }}>
          <svg viewBox="0 0 1440 30" preserveAspectRatio="none" height="30" className="w-full"
            style={{ animation: 'waveDrift 4s ease-in-out infinite alternate' }}>
            <path d="M0,15 C120,5 240,25 360,15 C480,5 600,25 720,15 C840,5 960,25 1080,15 C1200,5 1320,25 1440,15 L1440,30 L0,30 Z"
              fill="rgba(200,230,240,0.35)" />
          </svg>
        </div>

        {/* ══ SAND beach ══ */}
        <div
          className="absolute z-30 w-full"
          style={{
            bottom: 0,
            height: '32%',
            background: 'linear-gradient(180deg, #c8a96e 0%, #d4b37a 30%, #e0c080 60%, #c8a96e 100%)',
            boxShadow: 'inset 0 8px 30px rgba(0,0,0,0.4)',
          }}
        >
          {/* Sand texture lines */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              top: `${10 + i * 11}%`,
              left: 0,
              right: 0,
              height: 1,
              background: 'rgba(180,140,60,0.3)',
              transform: `scaleX(${0.7 + i * 0.04}) skewX(${i % 2 === 0 ? 1 : -1}deg)`,
            }} />
          ))}
          {/* Wet sand dark strip at top */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '22%',
            background: 'linear-gradient(180deg, rgba(120,90,40,0.5) 0%, transparent 100%)',
          }} />
          {/* Footprints */}
          {[15, 22, 30, 37, 44, 52, 60, 67].map((pos, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${pos}%`,
              top: `${30 + (i % 3) * 15}%`,
              width: 8, height: 14,
              background: 'rgba(160,110,50,0.4)',
              borderRadius: '50%',
              transform: `rotate(${i % 2 === 0 ? 10 : -10}deg)`,
            }} />
          ))}
        </div>

        {/* ══ FLOATING SAND PARTICLES ══ */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute z-35 rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              bottom: `${25 + Math.random() * 15}%`,
              background: `rgba(${200 + Math.floor(Math.random() * 55)}, ${160 + Math.floor(Math.random() * 40)}, ${80 + Math.floor(Math.random() * 40)}, ${0.3 + Math.random() * 0.4})`,
              animation: `sandFloat ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}

        {/* ══ PALM TREES ══ */}
        <motion.div style={{ y: palmY }} className="absolute inset-0 z-40 pointer-events-none">
          {/* Left palm */}
          <svg viewBox="0 0 220 480" className="absolute" style={{ left: '-2%', bottom: '28%', height: '75%', width: 'auto' }}>
            {/* Trunk */}
            <path d="M100,480 Q88,380 95,280 Q100,200 108,120" stroke="#5c3a1e" strokeWidth="14" fill="none" strokeLinecap="round"
              style={{ animation: 'palmSway 5s ease-in-out infinite alternate' }} />
            {/* Fronds */}
            {[[-60,-40],[0,-70],[60,-45],[110,-20],[-110,-15],[-30,-80],[40,-75]].map(([rx, ry], i) => (
              <path key={i}
                d={`M108,120 Q${108 + rx * 0.5},${120 + ry * 0.5} ${108 + rx},${120 + ry}`}
                stroke="#F5C518" strokeWidth={i === 1 ? 6 : 4} fill="none" strokeLinecap="round"
                style={{ animation: `frondSway ${3 + i * 0.4}s ease-in-out infinite alternate`, animationDelay: `${i * 0.3}s` }}
              />
            ))}
            {/* Coconuts */}
            <circle cx="115" cy="135" r="8" fill="#8B4513" />
            <circle cx="100" cy="128" r="6" fill="#7a3a0f" />
          </svg>

          {/* Right palm */}
          <svg viewBox="0 0 220 480" className="absolute" style={{ right: '-2%', bottom: '28%', height: '72%', width: 'auto', transform: 'scaleX(-1)' }}>
            <path d="M100,480 Q115,370 105,270 Q98,190 92,110" stroke="#5c3a1e" strokeWidth="14" fill="none" strokeLinecap="round"
              style={{ animation: 'palmSway 6s ease-in-out infinite alternate-reverse' }} />
            {[[-60,-40],[0,-70],[60,-45],[110,-20],[-110,-15],[-30,-80],[40,-75]].map(([rx, ry], i) => (
              <path key={i}
                d={`M92,110 Q${92 + rx * 0.5},${110 + ry * 0.5} ${92 + rx},${110 + ry}`}
                stroke="#F5C518" strokeWidth={i === 1 ? 6 : 4} fill="none" strokeLinecap="round"
                style={{ animation: `frondSway ${3.5 + i * 0.3}s ease-in-out infinite alternate`, animationDelay: `${i * 0.25 + 0.5}s` }}
              />
            ))}
            <circle cx="85" cy="122" r="8" fill="#8B4513" />
            <circle cx="100" cy="115" r="6" fill="#7a3a0f" />
          </svg>

          {/* Small mid-right palm */}
          <svg viewBox="0 0 150 340" className="absolute" style={{ right: '18%', bottom: '28%', height: '52%', width: 'auto' }}>
            <path d="M75,340 Q72,280 76,210 Q79,155 82,100" stroke="#4a2e12" strokeWidth="10" fill="none" strokeLinecap="round"
              style={{ animation: 'palmSway 7s ease-in-out infinite alternate' }} />
            {[[-45,-35],[5,-55],[50,-38],[85,-18],[-85,-12]].map(([rx, ry], i) => (
              <path key={i}
                d={`M82,100 Q${82 + rx * 0.5},${100 + ry * 0.5} ${82 + rx},${100 + ry}`}
                stroke="#F5C518" strokeWidth="3.5" fill="none" strokeLinecap="round"
                style={{ animation: `frondSway ${4 + i * 0.5}s ease-in-out infinite alternate`, animationDelay: `${i * 0.4}s` }}
              />
            ))}
          </svg>
        </motion.div>

        {/* ══ BEACH SHACK ══ */}
        <div className="absolute z-50" style={{ right: '24%', bottom: '30%' }}>
          <svg viewBox="0 0 140 120" width="140" height="120">
            {/* Shadow */}
            <ellipse cx="70" cy="118" rx="60" ry="6" fill="rgba(0,0,0,0.3)" />
            {/* Walls */}
            <rect x="20" y="55" width="100" height="58" fill="#3d2008" rx="2" />
            {/* Roof */}
            <polygon points="10,58 70,20 130,58" fill="#F0186B" />
            <polygon points="15,58 70,24 125,58" fill="#c0124f" />
            {/* Windows */}
            <rect x="28" y="68" width="22" height="18" fill="#F5C518" rx="1" />
            <rect x="90" y="68" width="22" height="18" fill="#F5C518" rx="1" />
            {/* Door */}
            <rect x="52" y="75" width="20" height="38" fill="#1a0a00" rx="1" />
            {/* Sign */}
            <rect x="22" y="45" width="96" height="18" fill="#F0186B" rx="3" />
            <text x="70" y="57.5" textAnchor="middle" fill="#F5C518" fontSize="9" fontFamily="monospace" fontWeight="bold" letterSpacing="1.5">GOA BEACH</text>
            {/* Lights string */}
            {[25, 40, 55, 70, 85, 100, 115].map((x, i) => (
              <circle key={i} cx={x} cy="43" r="3"
                fill={i % 3 === 0 ? '#F5C518' : i % 3 === 1 ? '#F0186B' : '#fff'}
                style={{ animation: `bulbFlicker ${1.5 + i * 0.2}s ease-in-out infinite alternate`, animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </svg>
        </div>

        {/* ══ SURFBOARDS ══ */}
        <div className="absolute z-45" style={{ right: '36%', bottom: '29%' }}>
          <svg viewBox="0 0 40 120" width="40" height="120">
            <ellipse cx="20" cy="60" rx="10" ry="55" fill="#F5C518" stroke="#e8a800" strokeWidth="2" />
            <ellipse cx="20" cy="60" rx="5" ry="25" fill="rgba(245,197,24,0.4)" />
            <ellipse cx="20" cy="60" rx="10" ry="55" fill="none" stroke="#F0186B" strokeWidth="1.5" strokeDasharray="6 4" />
          </svg>
        </div>
        <div className="absolute z-45" style={{ right: '33%', bottom: '29%' }}>
          <svg viewBox="0 0 40 120" width="33" height="100">
            <ellipse cx="20" cy="60" rx="10" ry="45" fill="#F0186B" stroke="#c0124f" strokeWidth="2" />
            <ellipse cx="20" cy="60" rx="5" ry="20" fill="rgba(240,24,107,0.3)" />
          </svg>
        </div>

        {/* ══ BEACH UMBRELLA ══ */}
        <div className="absolute z-45" style={{ left: '22%', bottom: '29%' }}>
          <svg viewBox="0 0 90 100" width="90" height="100">
            {/* Pole */}
            <line x1="45" y1="30" x2="45" y2="95" stroke="#8B6914" strokeWidth="3" strokeLinecap="round" />
            {/* Umbrella top */}
            <path d="M10,35 Q45,5 80,35" fill="#F5C518" />
            <path d="M10,35 Q27,20 45,35" fill="#e8a800" />
            <path d="M45,35 Q62,20 80,35" fill="#F0186B" />
            <ellipse cx="45" cy="35" rx="35" ry="4" fill="none" stroke="#F5C518" strokeWidth="1.5" />
            {/* Chair */}
            <rect x="28" y="80" width="34" height="14" fill="#8B6914" rx="2" />
            <line x1="30" y1="94" x2="28" y2="100" stroke="#8B6914" strokeWidth="2.5" />
            <line x1="58" y1="94" x2="60" y2="100" stroke="#8B6914" strokeWidth="2.5" />
          </svg>
        </div>

        {/* ══ SECOND UMBRELLA (left far) ══ */}
        <div className="absolute z-45" style={{ left: '10%', bottom: '29%', opacity: 0.7 }}>
          <svg viewBox="0 0 70 80" width="65" height="75">
            <line x1="35" y1="25" x2="35" y2="75" stroke="#6B4A10" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M8,28 Q35,4 62,28" fill="#F0186B" />
            <path d="M8,28 Q21,16 35,28" fill="#c0124f" />
            <path d="M35,28 Q48,16 62,28" fill="#F5C518" />
          </svg>
        </div>

        {/* ══ WALKING SILHOUETTES ══ */}
        <div className="absolute z-50 bottom-[29%]" style={{ animation: 'walkAcross 18s linear infinite' }}>
          <svg viewBox="0 0 60 60" width="45" height="45">
            <circle cx="30" cy="10" r="7" fill="#041A13" />
            <line x1="30" y1="17" x2="30" y2="38" stroke="#041A13" strokeWidth="4" strokeLinecap="round" />
            <line x1="30" y1="38" x2="20" y2="55" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="38" x2="40" y2="55" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="24" x2="16" y2="33" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="24" x2="44" y2="33" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="absolute z-50 bottom-[29%]" style={{ animation: 'walkAcross 24s linear infinite', animationDelay: '-8s', opacity: 0.6 }}>
          <svg viewBox="0 0 60 60" width="35" height="35">
            <circle cx="30" cy="10" r="7" fill="#041A13" />
            <line x1="30" y1="17" x2="30" y2="38" stroke="#041A13" strokeWidth="4" strokeLinecap="round" />
            <line x1="30" y1="38" x2="22" y2="54" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="38" x2="38" y2="54" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="24" x2="18" y2="32" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="30" y1="24" x2="42" y2="32" stroke="#041A13" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* ══ FLOATING SEAGULLS ══ */}
        {[
          { left: '15%', top: '18%', delay: 0, scale: 1 },
          { left: '40%', top: '12%', delay: 1.5, scale: 0.75 },
          { left: '65%', top: '22%', delay: 3, scale: 0.9 },
          { left: '80%', top: '15%', delay: 0.8, scale: 0.6 },
        ].map((s, i) => (
          <div key={i} className="absolute z-30" style={{ left: s.left, top: s.top, transform: `scale(${s.scale})`, animation: `birdFloat ${6 + i}s ease-in-out infinite`, animationDelay: `${s.delay}s` }}>
            <svg viewBox="0 0 40 20" width="40" height="20">
              <path d="M0,10 Q10,0 20,10 Q30,0 40,10" fill="none" stroke="rgba(244,239,230,0.8)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        ))}

        {/* ══ GOA HEADLINE STAMP ══ */}
        <div className="absolute z-50 top-4 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="px-5 py-2 bg-hh-yellow border-2 border-hh-yellow text-hh-green font-mono font-black text-sm uppercase tracking-[0.2em] shadow-[5px_5px_0_0_#F0186B,9px_9px_0_0_rgba(0,0,0,0.5)]"
          >
            🌴 HACKER HOUSE GOA 2026 🌊
          </motion.div>
        </div>

        {/* ══ 3D DEPTH VIGNETTE ══ */}
        <div className="absolute inset-0 z-60 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(5,15,10,0.7) 100%)',
        }} />
        {/* Bottom fade into page */}
        <div className="absolute bottom-0 left-0 right-0 z-60 h-16 pointer-events-none" style={{
          background: 'linear-gradient(to bottom, transparent, #0B3D2E)',
        }} />
        {/* Side vignettes */}
        <div className="absolute inset-y-0 left-0 z-60 w-16 pointer-events-none" style={{
          background: 'linear-gradient(to right, rgba(5,15,10,0.8), transparent)',
        }} />
        <div className="absolute inset-y-0 right-0 z-60 w-16 pointer-events-none" style={{
          background: 'linear-gradient(to left, rgba(5,15,10,0.8), transparent)',
        }} />
      </div>

      {/* ── Footer credits strip ── */}
      <div className="flex justify-between items-center px-6 py-3 bg-hh-darkgreen/80 border-t border-hh-yellow/20 font-mono text-[10px] uppercase tracking-widest text-hh-yellow/50">
        <span>© 2026 Hacker House Goa</span>
        <span className="text-hh-pink font-bold">#FrameInGoa</span>
        <span>2:47 PM Studio</span>
      </div>

      {/* ── All keyframe animations ── */}
      <style jsx>{`
        @keyframes twinkle {
          from { opacity: 0.2; transform: scale(1); }
          to   { opacity: 0.9; transform: scale(1.5); }
        }
        @keyframes rayPulse {
          from { opacity: 0.5; height: 45px; }
          to   { opacity: 1;   height: 65px; }
        }
        @keyframes waveDrift {
          from { transform: translateX(0); }
          to   { transform: translateX(-50px); }
        }
        @keyframes shimmer {
          from { transform: translateX(-100px); }
          to   { transform: translateX(100px); }
        }
        @keyframes palmSway {
          from { transform: rotate(-2deg); transform-origin: bottom center; }
          to   { transform: rotate(2deg);  transform-origin: bottom center; }
        }
        @keyframes frondSway {
          from { transform: rotate(-4deg) scale(1);   transform-origin: left center; }
          to   { transform: rotate(4deg)  scale(1.03); transform-origin: left center; }
        }
        @keyframes sandFloat {
          0%   { transform: translateY(0)   translateX(0); opacity: 0; }
          20%  { opacity: 0.8; }
          80%  { opacity: 0.6; }
          100% { transform: translateY(-40px) translateX(20px); opacity: 0; }
        }
        @keyframes bulbFlicker {
          from { opacity: 0.6; }
          to   { opacity: 1;   filter: brightness(1.3); }
        }
        @keyframes walkAcross {
          from { left: -60px; }
          to   { left: 105%; }
        }
        @keyframes birdFloat {
          0%   { transform: translateY(0)   translateX(0); }
          50%  { transform: translateY(-12px) translateX(15px); }
          100% { transform: translateY(0)   translateX(0); }
        }
      `}</style>
    </div>
  );
}
