import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Camera, Sparkles } from 'lucide-react';

const REVIEW_PHOTOS = [
  '/resources/ReviewPhotos/p2.jpg',
  '/resources/ReviewPhotos/p3.jpg',
  '/resources/ReviewPhotos/p4.jpg',
  '/resources/ReviewPhotos/p5.jpg',
  '/resources/ReviewPhotos/p6.jpg',
  '/resources/ReviewPhotos/p7.jpg',
  '/resources/ReviewPhotos/p8.jpg',
  '/resources/ReviewPhotos/p9.jpg',
  '/resources/ReviewPhotos/p10.jpg',
  '/resources/ReviewPhotos/p11.jpg',
  '/resources/ReviewPhotos/p12.jpg',
  '/resources/ReviewPhotos/p13.jpg',
  '/resources/ReviewPhotos/p14.jpg',
  '/resources/ReviewPhotos/p15.jpg',
  '/resources/ReviewPhotos/p16.jpg',
  '/resources/ReviewPhotos/p17.jpg',
  '/resources/ReviewPhotos/p18.jpg',
  '/resources/ReviewPhotos/p19.jpg',
  '/resources/ReviewPhotos/p20.jpg',
  '/resources/ReviewPhotos/p21.jpg',
  '/resources/ReviewPhotos/p22.jpg',
  '/resources/ReviewPhotos/p23.jpg',
  '/resources/ReviewPhotos/p24.jpg',
  '/resources/ReviewPhotos/p25.jpg',
  '/resources/ReviewPhotos/p26.jpg',
  '/resources/ReviewPhotos/27.jpg',
  '/resources/ReviewPhotos/p28.jpg',
];

export default function ReviewVideoSlideshow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // References for JS animation tracking
  const currentIdxRef = useRef(0);
  const zIndexRef = useRef(10);
  const isPlayingRef = useRef(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Get all image elements inside container
    const imgElems = container.querySelectorAll<HTMLImageElement>('.stack-image');
    if (imgElems.length === 0) return;

    // Initialize initial state: 1st image visible, others hidden
    imgElems.forEach((img, idx) => {
      if (idx === 0) {
        img.style.zIndex = '1';
        img.style.opacity = '1';
      } else {
        img.style.zIndex = '0';
        img.style.opacity = '0';
      }
      img.style.transition = 'opacity 800ms ease-in-out';
    });

    const advanceStack = () => {
      if (!isPlayingRef.current) return;

      const total = imgElems.length;
      const nextIdx = (currentIdxRef.current + 1) % total;
      const nextImg = imgElems[nextIdx];

      zIndexRef.current += 1;
      nextImg.style.zIndex = `${zIndexRef.current}`;
      nextImg.style.opacity = '0';

      // Force reflow for smooth transition
      void nextImg.offsetWidth;

      // Smoothly fade in on top of previous image
      nextImg.style.opacity = '1';

      currentIdxRef.current = nextIdx;
      setActivePhotoIndex(nextIdx);
    };

    // Run every 2000ms (2 seconds per image)
    const interval = setInterval(advanceStack, 2000);
    timerRef.current = interval;

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <section id="review-video-slideshow" className="relative py-16 sm:py-24 bg-gradient-to-b from-cream-50 via-cream-100 to-cream-50 border-t border-gold-400/20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white px-4 py-1.5 text-xs font-bold text-choc-900 shadow-xs mb-3">
            <Camera className="h-4 w-4 text-gold-600" />
            <span className="uppercase tracking-widest text-[11px] text-gold-700">Guest Moments</span>
          </div>          
        </div>

        {/* Responsive 16:9 Video Box */}
        <div className="relative mx-auto max-w-4xl rounded-2xl sm:rounded-3xl border-2 border-gold-400/30 bg-choc-950 p-2 sm:p-3 shadow-2xl overflow-hidden group">
          {/* 16:9 Aspect Ratio Outer Box */}
          <div
            ref={containerRef}
            className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-choc-900 shadow-inner"
          >
            {/* Render all 27 stack images as clean DOM elements */}
            {REVIEW_PHOTOS.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`Guest review photo ${index + 1}`}
                className="stack-image absolute inset-0 h-full w-full object-cover pointer-events-none"
                loading={index < 3 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
              />
            ))}

            {/* Video Player Style Overlay UI */}
            <div className="absolute inset-0 z-50 pointer-events-none flex flex-col justify-between p-4 sm:p-6 bg-gradient-to-t from-choc-950/80 via-transparent to-choc-950/40">
              {/* Top Controls Bar */}
              <div className="flex items-center justify-between text-white font-sans">
                <div className="flex items-center gap-2 rounded-full bg-choc-900/80 backdrop-blur-md px-3 py-1 border border-white/10 text-xs font-semibold shadow-md">
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="uppercase tracking-wider text-[10px] font-bold text-gold-300">
                    Continuous Reel
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-choc-900/80 backdrop-blur-md px-3 py-1 border border-white/10 text-xs font-mono text-cream-100 shadow-md">
                  <span className="text-gold-400 font-bold">{String(activePhotoIndex + 1).padStart(2, '0')}</span>
                  <span className="opacity-40">/</span>
                  <span>{REVIEW_PHOTOS.length}</span>
                </div>
              </div>

              {/* Center Play/Pause Interactive Hover Button */}
              <div className="pointer-events-auto self-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-full bg-gold-400/90 text-choc-900 shadow-xl border border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-gold-300 active:scale-95"
                  title={isPlaying ? 'Pause Reel' : 'Play Reel'}
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6 fill-choc-900 text-choc-900" />
                  ) : (
                    <Play className="h-6 w-6 fill-choc-900 text-choc-900 ml-1" />
                  )}
                </button>
              </div>

              {/* Bottom Progress & Title Bar */}
              <div className="flex items-center justify-between text-xs text-cream-100/90">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold-400" />
                  <span className="font-semibold text-xs text-cream-50">Carte D'Or Review Stack</span>
                </div>

                <span className="text-[11px] text-gold-300/80 italic hidden sm:inline">
                  Auto-stacking every 2 seconds
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
