import React, { useEffect, useRef, useState, useCallback, createContext, useContext } from 'react';
import { useScroll, motion, AnimatePresence, MotionValue } from 'motion/react';

interface ScrollContextType {
  scrollYProgress: MotionValue<number>;
}

const ScrollContext = createContext<ScrollContextType | null>(null);

export const useScrollProgress = () => {
  const context = useContext(ScrollContext);
  if (!context) throw new Error("useScrollProgress must be used within a VideoScrollPlayer");
  return context.scrollYProgress;
};

interface VideoScrollPlayerProps {
  videoUrl: string;
  onError?: () => void;
  children?: React.ReactNode;
}

export const VideoScrollPlayer: React.FC<VideoScrollPlayerProps> = ({ videoUrl, onError, children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestRef = useRef<number>(null);
  const lastTimeRef = useRef<number>(-1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video || !video.duration || isNaN(video.duration)) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const progress = scrollYProgress.get();
    const targetTime = progress * video.duration;

    // Only update if the time has changed significantly to save CPU
    if (Math.abs(lastTimeRef.current - targetTime) < 0.01) {
      requestRef.current = requestAnimationFrame(drawFrame);
      return;
    }

    video.currentTime = targetTime;
    
    const { innerWidth, innerHeight } = window;
    if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    }

    const videoRatio = video.videoWidth / video.videoHeight;
    const canvasRatio = canvas.width / canvas.height;

    let drawWidth, drawHeight, x, y;

    if (videoRatio > canvasRatio) {
      drawHeight = canvas.height;
      drawWidth = canvas.height * videoRatio;
      x = (canvas.width - drawWidth) / 2;
      y = 0;
    } else {
      drawWidth = canvas.width;
      drawHeight = canvas.width / videoRatio;
      x = 0;
      y = (canvas.height - drawHeight) / 2;
    }

    ctx.drawImage(video, x, y, drawWidth, drawHeight);
    lastTimeRef.current = targetTime;
    
    requestRef.current = requestAnimationFrame(drawFrame);
  }, [scrollYProgress]);

  useEffect(() => {
    const video = document.createElement('video');
    video.src = videoUrl;
    video.preload = 'auto';
    video.muted = true;
    video.playsInline = true;
    video.crossOrigin = "anonymous";
    videoRef.current = video;

    const handleCanPlayThrough = () => {
      if (video.duration === 0 || isNaN(video.duration)) {
        setError("Video asset appears to be empty or invalid.");
        if (onError) onError();
        return;
      }
      setIsLoaded(true);
      requestRef.current = requestAnimationFrame(drawFrame);
    };

    const handleError = () => {
      setError("Failed to load video asset.");
      if (onError) onError();
    };

    video.addEventListener('loadedmetadata', handleCanPlayThrough);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('loadedmetadata', handleCanPlayThrough);
      video.removeEventListener('error', handleError);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [videoUrl, drawFrame, onError]);

  return (
    <ScrollContext.Provider value={{ scrollYProgress }}>
      <div ref={containerRef} className="relative h-[800vh] w-full bg-black">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            className="h-full w-full object-cover"
          />
          
          {/* Vignette and Overlays */}
          <div className="vignette" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-primary/60 pointer-events-none" />
          
          {/* Content passed as children will be sticky with the video */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {children}
          </div>

          <AnimatePresence>
            {!isLoaded && !error && (
              <motion.div 
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center bg-black z-10"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="h-12 w-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                  <div className="text-accent font-serif text-2xl animate-pulse">
                    Synchronizing the Journey...
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black text-red-500 z-50">
              {error}
            </div>
          )}
        </div>
      </div>
    </ScrollContext.Provider>
  );
};
