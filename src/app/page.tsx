'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UploadBox from '@/components/UploadBox';
import IDCardGenerator from '@/components/IDCardGenerator';

export default function Home() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const marqueeContent = (
    <div className="flex gap-8 whitespace-nowrap">
      <span>🌴 HACKER HOUSE GOA 2026</span>
      <span>✦</span>
      <span>BUILDER PASSPORT PORTAL</span>
      <span>✦</span>
      <span>28 - 31 OCT 2026</span>
      <span>✦</span>
      <span>GOA, INDIA</span>
      <span>✦</span>
      <span>2:47 PM STUDIO</span>
      <span>✦</span>
      <span>#FRAMEINGOA</span>
      <span>✦</span>
    </div>
  );

  return (
    <main className="min-h-screen w-full flex flex-col pt-6 px-4 sm:px-6 pb-12 relative overflow-hidden font-sans bg-hh-green text-[#F4EFE6]">
      
      {/* Header - Stamped badge logo lockup matching hhgoa.com */}
      <header className="w-full max-w-6xl mx-auto flex justify-between items-center border-b-2 border-hh-yellow/20 pb-6 mb-8 z-10">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05, rotateZ: -1 }}
            className="border-2 border-hh-yellow px-3 py-1.5 bg-hh-darkgreen shadow-[4px_4px_0_0_#F5C518] font-mono leading-none cursor-pointer"
          >
            <span className="block text-hh-yellow font-black text-xl tracking-tighter">HH</span>
            <span className="block text-[10px] text-hh-yellow/90 font-bold tracking-widest uppercase mt-0.5">FRAME IN GOA</span>
          </motion.div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-hh-yellow font-serif uppercase">Hacker House Goa</h1>
            <p className="text-hh-muted text-xs font-mono tracking-widest mt-0.5 uppercase font-semibold">2026 Edition · Boarding Portal</p>
          </div>
        </div>
        <div className="hidden sm:block text-right font-mono text-xs text-hh-yellow/90 uppercase tracking-widest leading-relaxed">
          <p className="font-bold">DEST: GOA, INDIA</p>
          <p className="text-hh-muted">DATE: 28-31 OCT '26</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center z-10 w-full">
        <AnimatePresence mode="wait">
          {!imageSrc ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full text-center space-y-8"
            >
              <div className="space-y-4 max-w-4xl mx-auto relative">
                <div className="inline-block px-4 py-1 border-2 border-hh-yellow text-xs font-mono font-bold uppercase tracking-widest text-hh-yellow mb-1 bg-hh-darkgreen shadow-[3px_3px_0_0_#F5C518]">
                  Step 1: Check-in
                </div>

                {/* Ultra-Tall High-Contrast Bodoni Serif Headline with Floating Pink Goa Sticker */}
                <div className="relative pt-2 pb-4">
                  <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[100px] font-serif font-black tracking-tight uppercase text-hh-yellow leading-[0.95] drop-shadow-[0_6px_16px_rgba(0,0,0,0.4)]">
                    GET YOUR
                    <span className="block relative mt-1 text-hh-yellow">
                      MEMBERSHIP
                      <motion.span
                        whileHover={{ scale: 1.1, rotateZ: 5 }}
                        className="absolute -top-6 sm:-top-8 left-1/2 transform -translate-x-1/2 bg-hh-pink text-hh-yellow border-2 border-hh-yellow text-lg sm:text-2xl font-mono uppercase font-black px-4 py-1.5 shadow-[5px_5px_0_0_#072A1F] -rotate-3 z-20 tracking-wider cursor-pointer"
                      >
                        गोवा BUILDER
                      </motion.span>
                    </span>
                  </h2>
                </div>

                <p className="text-base sm:text-lg text-hh-muted max-w-lg mx-auto font-mono font-medium leading-relaxed pt-2">
                  Upload your photo to generate your official HH Goa 2026 builder membership card and profile frame.
                </p>
              </div>

              {/* Floating Marquee Text Banner */}
              <div className="w-full overflow-hidden bg-hh-darkgreen/90 border-y-2 border-hh-yellow/40 py-2.5 my-6 font-mono text-xs text-hh-yellow font-bold uppercase tracking-widest shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                <div className="animate-marquee flex gap-8">
                  {marqueeContent}
                  {marqueeContent}
                </div>
              </div>

              <UploadBox onImageReady={setImageSrc} />
            </motion.div>
          ) : (
            <motion.div
              key="generator"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full"
            >
              <IDCardGenerator imageSrc={imageSrc} onBack={() => setImageSrc(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </main>
  );
}




