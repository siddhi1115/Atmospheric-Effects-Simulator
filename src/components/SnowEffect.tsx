import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Snowflake } from "lucide-react";
import { SnowflakeType } from "../types";

interface SnowEffectProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function SnowEffect({ isActive, onComplete }: SnowEffectProps) {
  const [snowflakes, setSnowflakes] = useState<SnowflakeType[]>([]);
  const spawnIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const activeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to generate a single snowflake
  const createSnowflake = (startYPercent: number = -10): SnowflakeType => {
    const id = Math.random().toString(36).substring(2, 9);
    const size = Math.floor(Math.random() * 11) + 18; // Medium size: 18px to 28px
    const left = Math.random() * 100; // 0% to 100% viewport width
    
    // Calculate speed such that the snowflakes fall smoothly
    // A snowflake starting higher takes a bit longer, starting pre-seeded is quicker
    const standardDuration = Math.random() * 2 + 3.5; // 3.5s to 5.5s
    const startOffsetMultiplier = (110 - startYPercent) / 120; // portion of distance left to cover
    const duration = standardDuration * startOffsetMultiplier;

    const sway = Math.random() * 40 + 20; // 20px to 60px sway amplitude
    const opacity = Math.random() * 0.4 + 0.6; // Opacity 0.6 to 1.0 for crisp, visible crystals
    
    return {
      id,
      size,
      left,
      duration,
      delay: 0,
      sway,
      opacity,
    };
  };

  useEffect(() => {
    if (isActive) {
      // 1. Pre-seed 18 snowflakes at different random heights so the screen feels alive immediately
      const initialBatch: SnowflakeType[] = [];
      for (let i = 0; i < 18; i++) {
        const preSeededY = Math.random() * 90; // already fallen up to 90vh
        initialBatch.push(createSnowflake(preSeededY));
      }
      setSnowflakes(initialBatch);

      // 2. Continually spawn new snowflakes from the top
      spawnIntervalRef.current = setInterval(() => {
        setSnowflakes((prev) => {
          // Clean up off-screen/expired items (anything older than its duration, let's say keep array clean)
          // Since we use linear fall, we can append a new snowflake
          const newSnow = createSnowflake(-10);
          return [...prev, newSnow];
        });
      }, 140); // spawn rate

      // 3. 5 seconds complete trigger
      activeTimerRef.current = setTimeout(() => {
        // Stop spawning
        if (spawnIntervalRef.current) {
          clearInterval(spawnIntervalRef.current);
          spawnIntervalRef.current = null;
        }
        onComplete();
      }, 5000);

    } else {
      // If we became inactive, clear intervals but DO NOT immediately clear existing snowflakes
      // Let existing active snowflakes finish their beautiful fall animations naturally
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current);
        spawnIntervalRef.current = null;
      }
      if (activeTimerRef.current) {
        clearTimeout(activeTimerRef.current);
        activeTimerRef.current = null;
      }
    }

    return () => {
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
      if (activeTimerRef.current) clearTimeout(activeTimerRef.current);
    };
  }, [isActive]);

  // Clean up snowflakes list over time to save memory when not active
  useEffect(() => {
    if (!isActive && snowflakes.length > 0) {
      const cleanup = setTimeout(() => {
        setSnowflakes([]);
      }, 6000); // 6 seconds is enough for all pre-existing snowflakes to finish and unmount
      return () => clearTimeout(cleanup);
    }
  }, [isActive, snowflakes.length]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      <AnimatePresence>
        {snowflakes.map((snow) => (
          <motion.div
            key={snow.id}
            initial={{ 
              y: "-10vh", 
              x: 0, 
              rotate: 0, 
              opacity: 0,
              scale: 0.8
            }}
            animate={{ 
              y: "110vh",
              x: [0, snow.sway, -snow.sway, snow.sway / 2, 0],
              rotate: [0, 180, 360],
              opacity: [0, snow.opacity, snow.opacity, 0],
              scale: 1
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: snow.duration,
              ease: "linear",
              times: [0, 0.1, 0.85, 0.95, 1],
            }}
            style={{
              position: "absolute",
              left: `${snow.left}%`,
              width: `${snow.size}px`,
              height: `${snow.size}px`,
            }}
            className="text-slate-400/70"
          >
            <Snowflake 
              style={{ width: `${snow.size}px`, height: `${snow.size}px` }} 
              className="stroke-[1.25] drop-shadow-[0_1px_2px_rgba(255,255,255,0.4)]" 
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
