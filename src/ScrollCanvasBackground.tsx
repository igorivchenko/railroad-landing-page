import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function ScrollCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loadedPercent, setLoadedPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const START_FRAME = 18;
  const END_FRAME = 300;
  const TOTAL_FRAMES = END_FRAME - START_FRAME + 1;

  // Pad frame numbers: e.g. 18 -> "018", 100 -> "100"
  const pad = (num: number, size: number) => {
    let s = num + '';
    while (s.length < size) s = '0' + s;
    return s;
  };

  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    // Preload all frames
    const preloadImages = () => {
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const img = new Image();
        const frameNum = START_FRAME + i;
        img.src = `${import.meta.env.BASE_URL}frames/ezgif-frame-${pad(frameNum, 3)}.jpg`;

        img.onload = () => {
          loadedCount++;
          const percent = Math.round((loadedCount / TOTAL_FRAMES) * 100);
          setLoadedPercent(percent);

          if (loadedCount === TOTAL_FRAMES) {
            setIsLoaded(true);
          }
        };

        img.onerror = () => {
          console.error(`Failed to load image frame at: ${img.src}`);
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setIsLoaded(true);
          }
        };

        images.push(img);
      }
      imagesRef.current = images;
    };

    preloadImages();
  }, []);

  // Lock scroll during preloading to hide scrollbars and prevent background scroll
  useEffect(() => {
    if (!isLoaded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoaded]);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let targetScrollY = 0;
    let currentScrollY = window.scrollY; // Initialize to current scroll
    const LERP_FACTOR = 0.08; // Smoothness factor
    let lastFrameIndex = -1;
    let animationFrameId: number;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Redraw immediately on resize
      const currentFrame = getCurrentFrameIndex(currentScrollY);
      drawFrame(currentFrame);
    };

    const drawFrame = (index: number) => {
      const img = imagesRef.current[index];
      if (img && img.complete) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Aspect ratio cover algorithm
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const r = Math.max(window.innerWidth / iw, window.innerHeight / ih);

        const nw = iw * r;
        const nh = ih * r;

        // Centered
        const cx = (window.innerWidth - nw) * 0.5;
        const cy = (window.innerHeight - nh) * 0.5;

        ctx.drawImage(img, cx, cy, nw, nh);
      }
    };

    const getCurrentFrameIndex = (scrollYValue: number) => {
      const html = document.documentElement;
      const maxScroll = html.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return 0;

      const scrollFraction = Math.min(1, Math.max(0, scrollYValue / maxScroll));
      return Math.min(TOTAL_FRAMES - 1, Math.floor(scrollFraction * TOTAL_FRAMES));
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const render = () => {
      // Smooth lerp scroll value
      const diff = targetScrollY - currentScrollY;
      if (Math.abs(diff) > 0.05) {
        currentScrollY += diff * LERP_FACTOR;
      } else {
        currentScrollY = targetScrollY;
      }

      const currentFrame = getCurrentFrameIndex(currentScrollY);

      if (currentFrame !== lastFrameIndex) {
        drawFrame(currentFrame);
        lastFrameIndex = currentFrame;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    // Initial draw and loop kick-off
    resizeCanvas();
    render();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded]);

  return (
    <>
      {/* Background canvas */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10"
        style={{
          opacity: isLoaded ? 1 : 0, // Full opacity for original brightness
          transition: 'opacity 1s ease-in-out',
          backgroundColor: '#0a0a0c',
        }}
      />

      {/* Sleek, Premium Glassmorphism Loader */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-9999 flex items-center justify-center bg-[#0a0a0c] backdrop-blur-md"
          >
            <div className="bg-white/3 border border-white/10 p-12 rounded-[32px] shadow-2xl flex flex-col items-center w-[340px] backdrop-blur-xl">
              <div className="w-12 h-12 border-3 border-white/5 border-t-indigo-500 rounded-full animate-spin mb-6" />
              <div className="text-sm font-semibold tracking-[0.15em] uppercase text-white/90 mb-4 select-none">
                Loading Paris
              </div>
              <div className="w-full h-[6px] bg-white/5 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-linear-to-r from-indigo-500 to-purple-500 transition-all duration-100"
                  style={{ width: `${loadedPercent}%` }}
                />
              </div>
              <div className="text-xs font-bold text-white/40 tracking-wider select-none">
                {loadedPercent}%
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
