'use client';

import { useCallback, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Loader2, Camera } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '@/lib/soundEffects';

interface UploadBoxProps {
  onImageReady: (imageSrc: string) => void;
}

export default function UploadBox({ onImageReady }: UploadBoxProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Webcam modal state
  const [showWebcam, setShowWebcam] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const processFile = async (file: File) => {
    setIsProcessing(true);
    setError(null);
    sound.playClick();
    try {
      let processedFile = file;

      // Convert HEIC
      if (file.type === 'image/heic' || file.name.toLowerCase().endsWith('.heic')) {
        const heic2any = (await import('heic2any')).default;
        const converted = await heic2any({
          blob: file,
          toType: 'image/jpeg',
        });
        processedFile = new File(
          [Array.isArray(converted) ? converted[0] : converted],
          file.name.replace(/\.heic$/i, '.jpeg'),
          { type: 'image/jpeg' }
        );
      }

      const compressedFile = await imageCompression(processedFile, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      });

      const url = URL.createObjectURL(compressedFile);
      onImageReady(url);
    } catch (err) {
      console.error(err);
      setError('Failed to process image. Please try another one.');
    } finally {
      setIsProcessing(false);
    }
  };

  const startWebcam = async () => {
    sound.playClick();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      setStream(s);
      setShowWebcam(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      }, 100);
    } catch (err) {
      console.error('Webcam access error', err);
      setError('Could not access camera. Please allow camera permissions.');
    }
  };

  const captureWebcam = () => {
    if (!videoRef.current) return;
    sound.playClick();
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      stopWebcam();
      onImageReady(dataUrl);
    }
  };

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setShowWebcam(false);
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      processFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/heic': ['.heic'],
    },
    maxFiles: 1,
    noClick: true,   // we handle click manually via the Browse button
    noKeyboard: true,
  });

  return (
    <div className="w-full max-w-xl mx-auto space-y-4">

      {/* 3D Dropzone — drag-and-drop zone only, no click handler conflict */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        className="w-full"
      >
        <div
          {...getRootProps()}
          className={`relative flex flex-col items-center justify-center p-8 sm:p-10 text-center border-2 bg-hh-darkgreen rounded-none transition-all duration-200 ${
            isDragActive
              ? 'border-hh-pink shadow-[8px_8px_0_0_#F0186B,14px_14px_0_0_#041A13]'
              : 'border-hh-yellow shadow-[6px_6px_0_0_#F5C518,12px_12px_0_0_#041A13]'
          }`}
        >
          {/* Hidden file input */}
          <input {...getInputProps()} />

          {isProcessing ? (
            <div className="flex flex-col items-center space-y-4">
              <Loader2 className="w-10 h-10 text-hh-yellow animate-spin" />
              <p className="text-sm font-mono font-bold uppercase text-hh-yellow tracking-widest">
                Scanning Document...
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-4">
              <motion.div
                whileHover={{ rotateZ: 5, scale: 1.1 }}
                className="p-4 bg-hh-green border-2 border-hh-yellow rounded-none shadow-[4px_4px_0_0_#F5C518]"
              >
                <UploadCloud className="w-9 h-9 text-hh-yellow" />
              </motion.div>

              <div>
                <p className="text-2xl font-bold font-serif text-hh-yellow uppercase tracking-wide">
                  {isDragActive ? 'Drop it here!' : 'Upload Your Photo'}
                </p>
                <p className="text-xs text-hh-muted mt-1 font-mono font-semibold tracking-wider">
                  {isDragActive
                    ? 'Release to upload'
                    : 'Drag & drop your photo here, or use the buttons below'}
                </p>
              </div>

              <p className="text-[10px] font-mono text-hh-yellow/40 uppercase tracking-widest">
                JPG · PNG · HEIC
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Action buttons — outside the dropzone, no event conflicts */}
      {!isProcessing && (
        <div className="flex gap-3 w-full">
          {/* Browse Files — calls open() directly on the hidden input */}
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { sound.playClick(); open(); }}
            className="flex-1 py-4 text-sm font-bold font-mono text-hh-green bg-hh-yellow border-2 border-hh-yellow rounded-none uppercase tracking-widest shadow-[4px_4px_0_0_#072A1F] hover:shadow-[6px_6px_0_0_#072A1F] cursor-pointer transition-all"
          >
            Browse Files
          </motion.button>

          {/* Take Selfie */}
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={startWebcam}
            className="flex-1 py-4 text-sm font-bold font-mono text-hh-yellow bg-hh-green border-2 border-hh-yellow rounded-none uppercase tracking-widest shadow-[4px_4px_0_0_#F5C518] hover:shadow-[6px_6px_0_0_#F5C518] flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Camera className="w-4 h-4" />
            Take Selfie
          </motion.button>
        </div>
      )}

      {/* Webcam Modal */}
      <AnimatePresence>
        {showWebcam && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-hh-darkgreen border-2 border-hh-yellow p-6 max-w-md w-full shadow-[8px_8px_0_0_#F5C518] space-y-4"
            >
              <h3 className="text-xl font-bold font-serif text-hh-yellow uppercase">
                Take Builder Selfie
              </h3>
              <div className="relative aspect-video bg-black border-2 border-hh-yellow overflow-hidden">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={captureWebcam}
                  className="flex-1 py-3 bg-hh-yellow text-hh-green font-mono font-bold uppercase tracking-widest text-sm border-2 border-hh-yellow shadow-[3px_3px_0_0_#072A1F] cursor-pointer"
                >
                  Capture Photo
                </button>
                <button
                  onClick={stopWebcam}
                  className="px-4 py-3 bg-hh-green text-hh-yellow font-mono font-bold uppercase tracking-widest text-sm border-2 border-hh-yellow/40 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {error && (
        <p className="text-sm text-center text-hh-pink font-bold uppercase font-mono tracking-wider">
          {error}
        </p>
      )}
    </div>
  );
}
