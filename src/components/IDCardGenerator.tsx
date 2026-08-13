'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RefreshCw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { renderToCanvas, TemplateMode, TemplateTheme } from '@/lib/canvasRenderer';
import { getRandomTitle } from '@/lib/builderTitles';
import ShareButton from './ShareButton';
import { sound } from '@/lib/soundEffects';

interface IDCardGeneratorProps {
  imageSrc: string;
  onBack: () => void;
}

const STICKER_OPTIONS = [
  '🌴 GOA VIBES',
  '⚡ 10X SHIPPER',
  '🤖 AI BUILT',
  '🦀 RUST',
  '☀️ SOLANA',
  '🔥 NO SLEEP'
];

export default function IDCardGenerator({ imageSrc, onBack }: IDCardGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<TemplateMode>('id-card');
  const [theme, setTheme] = useState<TemplateTheme>('emerald');
  const [selectedStickers, setSelectedStickers] = useState<string[]>(['🌴 GOA VIBES']);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [stack, setStack] = useState('');
  const [builderTitle, setBuilderTitle] = useState('');
  
  const [twitter, setTwitter] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [mission, setMission] = useState('');

  const [blob, setBlob] = useState<Blob | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  // 3D Tilt Card State
  const [tilt, setTilt] = useState({ x: 0, y: 0, glossX: 50, glossY: 50 });

  useEffect(() => {
    setBuilderTitle(getRandomTitle());
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardContainerRef.current) return;
    const rect = cardContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = -((y - centerY) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    const glossX = (x / rect.width) * 100;
    const glossY = (y / rect.height) * 100;

    setTilt({ x: rotateX, y: rotateY, glossX, glossY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, glossX: 50, glossY: 50 });
  };

  const toggleSticker = (sticker: string) => {
    sound.playClick();
    if (selectedStickers.includes(sticker)) {
      setSelectedStickers(selectedStickers.filter(s => s !== sticker));
    } else {
      if (selectedStickers.length < 3) {
        setSelectedStickers([...selectedStickers, sticker]);
      }
    }
  };

  const handleTitleRoll = () => {
    sound.playDiceRoll();
    setBuilderTitle(getRandomTitle());
  };

  const generateCanvas = async () => {
    if (!canvasRef.current) return;
    setIsRendering(true);
    sound.playClick();
    
    await new Promise((res) => setTimeout(res, 300));
    
    const generatedBlob = await renderToCanvas(canvasRef.current, {
      mode,
      userImageSrc: imageSrc,
      name,
      role,
      stack,
      builderTitle,
      twitter,
      github,
      linkedin,
      portfolio,
      mission
    });
    
    setBlob(generatedBlob);
    setIsRendering(false);
    sound.playSuccess();

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#0B3D2E', '#F5C518', '#F0186B', '#135240'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8"
    >
      {/* Left Form Box */}
      <div className="lg:col-span-7 space-y-6 bg-hh-darkgreen p-6 sm:p-8 border-2 border-hh-yellow rounded-none shadow-[8px_8px_0_0_#F5C518,14px_14px_0_0_#041A13]">
        
        <div className="flex justify-between items-start">
          <div>
            <button onClick={() => { sound.playClick(); onBack(); }} className="text-hh-yellow hover:text-hh-pink mb-2 text-xs font-bold font-mono uppercase tracking-widest flex items-center gap-2 transition-colors cursor-pointer">
              &larr; Abort & Restart
            </button>
            <h2 className="text-3xl font-bold font-serif text-hh-yellow mb-1 uppercase tracking-wide">Builder Identity</h2>
            <p className="text-hh-muted font-mono text-xs sm:text-sm font-semibold">Provide your manifesto for the exclusive Hacker House Goa Membership.</p>
          </div>

          <button
            onClick={() => {
              const nextState = !soundOn;
              setSoundOn(nextState);
              sound.enabled = nextState;
              if (nextState) sound.playClick();
            }}
            className="p-2 border border-hh-yellow/40 text-hh-yellow hover:border-hh-yellow hover:bg-hh-yellow/10"
            title="Toggle Sound Effects"
          >
            {soundOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 opacity-40" />}
          </button>
        </div>

        {/* Mode & Theme Selector Bar */}
        <div className="space-y-3">
          <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest">Select Format</label>
          <div className="flex border-2 border-hh-yellow p-1 bg-hh-green rounded-none">
            <button
              onClick={() => { sound.playClick(); setMode('id-card'); }}
              className={`flex-1 py-3 text-xs sm:text-sm font-bold font-mono uppercase tracking-widest transition-all rounded-none ${
                mode === 'id-card'
                  ? 'bg-hh-yellow text-hh-green'
                  : 'text-hh-yellow/70 hover:text-hh-yellow hover:bg-hh-yellow/10'
              }`}
            >
              Membership Card
            </button>
            <button
              onClick={() => { sound.playClick(); setMode('frame'); }}
              className={`flex-1 py-3 text-xs sm:text-sm font-bold font-mono uppercase tracking-widest transition-all rounded-none ${
                mode === 'frame'
                  ? 'bg-hh-yellow text-hh-green'
                  : 'text-hh-yellow/70 hover:text-hh-yellow hover:bg-hh-yellow/10'
              }`}
            >
              PFP Frame
            </button>
          </div>
        </div>

        {/* Custom Sticker Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest">Add Custom Stickers (Max 3)</label>
          <div className="flex flex-wrap gap-2">
            {STICKER_OPTIONS.map((st) => {
              const active = selectedStickers.includes(st);
              return (
                <button
                  key={st}
                  onClick={() => toggleSticker(st)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold border transition-all uppercase cursor-pointer ${
                    active
                      ? 'bg-hh-pink text-hh-yellow border-hh-yellow shadow-[2px_2px_0_0_#072A1F]'
                      : 'bg-hh-green text-hh-muted border-hh-yellow/40 hover:border-hh-yellow hover:text-hh-yellow'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>

        {mode === 'id-card' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-6"
          >
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="font-bold font-serif text-hh-yellow uppercase border-b border-hh-yellow/30 pb-2 text-sm tracking-wider">Personal Data</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aditya Joshi"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={20}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">Assigned Designation</label>
                  <div className="flex items-center gap-2 border-b-2 border-hh-yellow/40 bg-hh-green/80 px-3 py-1">
                    <input
                      type="text"
                      value={builderTitle}
                      readOnly
                      className="flex-1 bg-transparent text-hh-yellow font-mono font-bold text-xs sm:text-sm outline-none"
                    />
                    <button
                      onClick={handleTitleRoll}
                      className="p-1 hover:bg-hh-pink hover:text-white text-hh-yellow transition-colors rounded-none cursor-pointer"
                      title="Regenerate Designation"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">Primary Role</label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Web3 Dev"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={15}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">Tech Stack</label>
                  <input
                    type="text"
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                    placeholder="e.g. React/Rust"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={15}
                  />
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="font-bold font-serif text-hh-yellow uppercase border-b border-hh-yellow/30 pb-2 text-sm tracking-wider">Digital Presence</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">X/Twitter Handle</label>
                  <input
                    type="text"
                    value={twitter}
                    onChange={(e) => setTwitter(e.target.value)}
                    placeholder="@username"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={20}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">GitHub Username</label>
                  <input
                    type="text"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="username"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={30}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">LinkedIn Username</label>
                  <input
                    type="text"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="in/username"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={30}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">Portfolio / Link</label>
                  <input
                    type="text"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="domain.com"
                    className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none"
                    maxLength={30}
                  />
                </div>
              </div>
            </div>

            {/* Mission */}
            <div className="space-y-4">
              <h3 className="font-bold font-serif text-hh-yellow uppercase border-b border-hh-yellow/30 pb-2 text-sm tracking-wider">The Mission</h3>
              <div>
                <label className="block text-xs font-bold font-mono text-hh-yellow uppercase tracking-widest mb-1">What I build</label>
                <textarea
                  value={mission}
                  onChange={(e) => setMission(e.target.value)}
                  placeholder="Building decentralized applications and AI-powered tools"
                  className="w-full bg-hh-green/80 border-b-2 border-hh-yellow/40 px-3 py-2 text-white placeholder-hh-muted/40 focus:outline-none focus:border-hh-yellow transition-colors font-mono text-sm rounded-none resize-none h-16"
                  maxLength={60}
                />
              </div>
            </div>
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={generateCanvas}
          disabled={isRendering || (mode === 'id-card' && !name)}
          className="w-full py-4 bg-hh-yellow text-hh-green font-bold font-mono uppercase tracking-widest text-lg border-2 border-hh-yellow rounded-none shadow-[6px_6px_0_0_#041A13] hover:bg-hh-yellow/95 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4 cursor-pointer"
        >
          {isRendering ? 'Processing Document...' : 'Issue Official Passport'}
        </motion.button>
      </div>

      {/* Right Interactive 3D Glossy Holographic Card Tilt Preview */}
      <div className="lg:col-span-5 flex flex-col items-center justify-start mt-8 lg:mt-0">
        <div className="sticky top-8 w-full flex flex-col items-center">
          
          {/* 3D Holographic Card Container */}
          <div
            ref={cardContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              perspective: '1000px',
            }}
            className="w-full max-w-[400px] cursor-pointer"
          >
            <div
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: tilt.x === 0 ? 'transform 0.5s ease' : 'none',
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full aspect-[4/5] bg-hh-darkgreen border-2 border-hh-yellow p-2 rounded-none shadow-[10px_10px_0_0_#F5C518,18px_18px_0_0_#041A13] flex items-center justify-center overflow-hidden group"
            >
              <canvas ref={canvasRef} className="hidden" />
              
              {blob ? (
                <img
                  src={URL.createObjectURL(blob)}
                  alt="Generated Output"
                  className="w-full h-full object-contain border border-hh-yellow/40 rounded-none"
                />
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto mb-4 border-2 border-dashed border-hh-yellow/50 rounded-none flex items-center justify-center bg-hh-green/50 shadow-[4px_4px_0_0_#F5C518]">
                    <Sparkles className="w-8 h-8 text-hh-yellow animate-pulse" />
                  </div>
                  <p className="text-hh-yellow text-sm font-mono uppercase tracking-widest font-bold mb-1">Interactive 3D Preview</p>
                  <p className="text-hh-muted text-xs font-mono">Fill out data & click 'Issue Official Passport'</p>
                </div>
              )}

              {/* Glossy Holographic Rainbow Reflective Overlay */}
              <div
                style={{
                  background: `radial-gradient(circle at ${tilt.glossX}% ${tilt.glossY}%, rgba(255, 255, 255, 0.35) 0%, rgba(240, 24, 107, 0.15) 30%, rgba(245, 197, 24, 0.1) 60%, transparent 80%)`,
                }}
                className="absolute inset-0 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
          
          <ShareButton blob={blob} mode={mode} />
        </div>
      </div>
    </motion.div>
  );
}


