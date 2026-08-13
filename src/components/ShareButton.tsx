'use client';

import { useState } from 'react';
import { Share2, Download } from 'lucide-react';

const XLogo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
);

interface ShareButtonProps {
  blob: Blob | null;
  mode: 'frame' | 'id-card';
}

export default function ShareButton({ blob, mode }: ShareButtonProps) {
  const [isSharing, setIsSharing] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const defaultText = 'I just created my Hacker House Goa 2026 Builder Identity 🚀\n\nBuilding with the best creators and hackers.\n\n#FrameInGoa';

  const handleDownload = () => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hh-goa-2026-${mode}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  const handleShare = async () => {
    if (!blob) return;

    const file = new File([blob], `hh-goa-2026-${mode}.png`, { type: 'image/png' });

    // Try Web Share API (mostly works on mobile)
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        setIsSharing(true);
        await navigator.share({
          files: [file],
          title: 'HH Goa 2026 Builder Identity',
          text: defaultText,
        });
      } catch (err) {
        console.error('Error sharing', err);
      } finally {
        setIsSharing(false);
      }
    } else {
      // Fallback: Download and open X
      handleDownload();
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        defaultText + '\n\n(Attach your downloaded image!)'
      )}`;
      window.open(twitterUrl, '_blank');
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto mt-8">
      <button
        onClick={handleDownload}
        disabled={!blob}
        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-hh-darkgreen border-2 border-hh-yellow text-hh-yellow font-bold font-mono uppercase tracking-widest transition-all rounded-none hover:bg-hh-yellow hover:text-hh-green shadow-[4px_4px_0_0_#072A1F] hover:shadow-none hover:translate-y-[4px] hover:translate-x-[4px] disabled:opacity-50"
      >
        <Download className="w-5 h-5" />
        {downloaded ? 'Saved!' : 'Save PNG'}
      </button>

      <button
        onClick={handleShare}
        disabled={!blob || isSharing}
        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-hh-yellow border-2 border-hh-yellow text-hh-green font-bold font-mono uppercase tracking-widest transition-all rounded-none hover:bg-hh-yellow/90 shadow-[4px_4px_0_0_#072A1F] hover:shadow-none hover:translate-y-[4px] hover:translate-x-[4px] disabled:opacity-50"
      >
        {isSharing ? (
          <Share2 className="w-5 h-5 animate-pulse" />
        ) : (
          <XLogo />
        )}
        Post to X
      </button>
    </div>
  );
}

