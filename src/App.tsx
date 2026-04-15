import { useEffect, useState } from 'react';
import { motion, useTransform } from 'motion/react';
import { VideoScrollPlayer, useScrollProgress } from './components/VideoScrollPlayer';
import { Section } from './components/Section';
import { Navbar } from './components/Navbar';

// Cinematic background video (Uploaded asset)
const VIDEO_URL = "/assets/output_web_final.mp4";
const FALLBACK_VIDEO_URL = "https://assets.mixkit.co/videos/preview/mixkit-sun-shining-over-a-rice-field-4265-large.mp4";

export default function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [videoSource, setVideoSource] = useState(VIDEO_URL);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleVideoError = () => {
    console.warn("Primary video failed to load, switching to fallback.");
    setVideoSource(FALLBACK_VIDEO_URL);
  };

  return (
    <main className="relative min-h-screen w-full bg-primary font-sans selection:bg-accent selection:text-primary">
      <Navbar />
      
      {isMobile ? (
        <div className="relative">
          <div className="fixed inset-0 z-0">
            <video
              src={videoSource}
              autoPlay
              muted
              loop
              playsInline
              onError={handleVideoError}
              className="h-full w-full object-cover opacity-60"
            />
            <div className="vignette" />
          </div>
          <div className="relative z-10">
            <Section index={0} title="Born in India" subtitle="Rooted in tradition, nurtured by the sun." />
            <Section index={1} title="Traveling the World" subtitle="Across cultures and cuisines." />
            <Section index={2} title="One Rice. Many Worlds." subtitle="From London to Kyoto." />
            <Section index={3} title="Recognized Everywhere" subtitle="Felt like home." />
            <RevealSection />
          </div>
        </div>
      ) : (
        <VideoScrollPlayer videoUrl={videoSource} onError={handleVideoError}>
          <ScrollSyncedContent />
        </VideoScrollPlayer>
      )}

      {/* Footer */}
      <footer className="relative z-30 border-t border-white/10 bg-primary py-16 px-8 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="relative h-8 w-5 rounded-full border-2 border-cream/40">
              <div className="absolute left-1/2 top-1 h-1.5 w-0.5 -translate-x-1/2 bg-accent" />
            </div>
            <span className="text-[10px] uppercase tracking-[2px] text-cream/40">Scroll to Explore</span>
          </div>
          
          <div className="flex gap-12 text-[10px] font-semibold uppercase tracking-widest text-cream/40">
            <a href="#" className="hover:text-accent transition-colors">Heritage</a>
            <a href="#" className="hover:text-accent transition-colors">Process</a>
            <a href="#" className="hover:text-accent transition-colors">Global</a>
          </div>
          
          <p className="text-[10px] text-cream/20 uppercase tracking-widest">
            © 2024 Heritage Grains. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function ScrollSyncedContent() {
  const scrollYProgress = useScrollProgress();

  // Define opacity and y transforms for each section based on scroll progress
  // We use slightly non-overlapping ranges to ensure no text overlaps
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [0, 0, -40]);
  const z1 = useTransform(scrollYProgress, [0, 0.15, 0.16], [10, 10, 0]);

  const opacity2 = useTransform(scrollYProgress, [0.18, 0.25, 0.35, 0.4], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.18, 0.25, 0.35, 0.4], [40, 0, 0, -40]);
  const z2 = useTransform(scrollYProgress, [0.18, 0.4, 0.41], [0, 10, 0]);

  const opacity3 = useTransform(scrollYProgress, [0.43, 0.5, 0.6, 0.65], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.43, 0.5, 0.6, 0.65], [40, 0, 0, -40]);
  const z3 = useTransform(scrollYProgress, [0.43, 0.65, 0.66], [0, 10, 0]);

  const opacity4 = useTransform(scrollYProgress, [0.68, 0.75, 0.85, 0.9], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.68, 0.75, 0.85, 0.9], [40, 0, 0, -40]);
  const z4 = useTransform(scrollYProgress, [0.68, 0.9, 0.91], [0, 10, 0]);

  const opacity5 = useTransform(scrollYProgress, [0.93, 0.98, 1], [0, 1, 1]);
  const y5 = useTransform(scrollYProgress, [0.93, 0.98, 1], [40, 0, 0]);
  const z5 = useTransform(scrollYProgress, [0.93, 1], [0, 10]);

  return (
    <div className="h-full w-full">
      <motion.div style={{ opacity: opacity1, y: y1, zIndex: z1 }} className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex flex-col items-center">
          <Section index={0} title="Born in India" subtitle="Rooted in tradition, nurtured by the sun, and harvested with care." />
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-[-100px] flex flex-col items-center gap-3"
          >
            <div className="relative h-10 w-6 rounded-full border-2 border-accent/30">
              <motion.div 
                animate={{ y: [4, 20, 4] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute left-1/2 top-1 h-2 w-1 -translate-x-1/2 rounded-full bg-accent"
              />
            </div>
            <span className="text-[10px] uppercase tracking-[3px] text-accent/60 font-medium">Scroll to Begin</span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div style={{ opacity: opacity2, y: y2, zIndex: z2 }} className="absolute inset-0 flex items-center justify-center">
        <Section index={1} title="Traveling the World" subtitle="Across cultures and cuisines, our grains have become a symbol of quality." />
      </motion.div>

      <motion.div style={{ opacity: opacity3, y: y3, zIndex: z3 }} className="absolute inset-0 flex items-center justify-center">
        <Section index={2} title="One Rice. Many Worlds." subtitle="From the bustling streets of London to the serene landscapes of Kyoto." />
      </motion.div>

      <motion.div style={{ opacity: opacity4, y: y4, zIndex: z4 }} className="absolute inset-0 flex items-center justify-center">
        <Section index={3} title="Recognized Everywhere" subtitle="A taste that transcends boundaries. Felt like home, no matter where you are." />
      </motion.div>

      <motion.div style={{ opacity: opacity5, y: y5, zIndex: z5 }} className="absolute inset-0 flex items-center justify-center">
        <RevealSection />
      </motion.div>
    </div>
  );
}

function RevealSection() {
  return (
    <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
      <div className="text-left">
        <span className="mb-4 block font-sans text-sm uppercase tracking-[4px] text-accent">The Reveal</span>
        <h2 className="mb-6 text-6xl font-light italic leading-[0.9] md:text-8xl text-cream">
          Global in Taste<br />Indian at Heart
        </h2>
        <p className="mb-12 max-w-md text-lg text-cream/60 leading-relaxed">
          From the fertile plains of India to the sophisticated kitchens of the world.
        </p>
        
        <div className="flex gap-12 mt-12">
          <div className="text-left">
            <h3 className="font-serif text-4xl text-accent mb-1">120+</h3>
            <p className="text-[10px] uppercase tracking-widest text-cream/40">Countries Served</p>
          </div>
          <div className="text-left">
            <h3 className="font-serif text-4xl text-accent mb-1">100%</h3>
            <p className="text-[10px] uppercase tracking-widest text-cream/40">Organic Sourcing</p>
          </div>
        </div>
      </div>

      <div className="relative flex justify-center">
        <div className="relative z-10 h-[500px] w-[400px] bg-gradient-to-br from-[#124736] to-[#092b21] border border-accent/20 rounded-[4px] shadow-[50px_50px_100px_rgba(0,0,0,0.5)] p-10">
          <div className="h-full w-full border border-accent p-6 flex flex-col justify-between items-center text-center">
            <div className="h-16 w-16 rounded-full border border-accent flex items-center justify-center text-[10px] font-bold text-accent uppercase">
              Grade A1
            </div>
            <div className="font-serif text-4xl text-accent">
              Premium<br />Long Grain
            </div>
            <div className="text-[11px] opacity-70 text-accent">
              Net Wt. 5kg / 11.02 lbs
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
