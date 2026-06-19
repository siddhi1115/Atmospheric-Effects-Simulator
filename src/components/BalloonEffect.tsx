import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BalloonType } from "../types";

// Premium, elegant formal visual tones (no bright primary children's party colors)
const BALLOON_COLORS = [
  "rgba(51, 65, 85, 0.9)",   // Slate Blue/Gray
  "rgba(15, 118, 110, 0.9)", // Deep Teal
  "rgba(141, 24, 24, 0.9)",  // Burgundy Red
  "rgba(202, 138, 4, 0.9)",  // Antique Gold/Amber
  "rgba(67, 56, 202, 0.9)",  // Indigo Blue
  "rgba(109, 40, 217, 0.9)", // Amethyst Purple
  "rgba(120, 113, 108, 0.9)",// Warm Stone/Taupe
  "rgba(4, 120, 87, 0.9)"    // Emerald/Mint Forest
];

interface BalloonEffectProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function BalloonEffect({ isActive, onComplete }: BalloonEffectProps) {
  const [balloons, setBalloons] = useState<BalloonType[]>([]);
  const spawnIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const activeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to generate a single balloon
  const createBalloon = (startYPercent: number = 115): BalloonType => {
    const id = Math.random().toString(36).substring(2, 9);
    const size = Math.floor(Math.random() * 11) + 40; // Medium size: 40px to 50px wide
    const left = Math.random() * 90 + 5; // Keep 5% safety margin on left/right

    // Calculate duration based on remaining distance to travel
    const standardDuration = Math.random() * 2 + 4.0; // 4s to 6s
    const remainingDistancePos = startYPercent + 15; // travel up to -15vh
    const distanceFactor = remainingDistancePos / 130;
    const duration = Math.max(2.5, standardDuration * distanceFactor);

    const sway = Math.random() * 50 + 25; // 25px to 75px horizontal drift sway
    const opacity = Math.random() * 0.15 + 0.85; // Solid but slightly translucent overlay look
    const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];

    return {
      id,
      size,
      left,
      duration,
      delay: 0,
      color,
      sway,
      opacity,
    };
  };

  useEffect(() => {
    if (isActive) {
      // 1. Pre-seed 14 balloons at different vertical viewport points for immediate feedback
      const initialBatch: BalloonType[] = [];
      for (let i = 0; i < 14; i++) {
        const preSeededY = Math.random() * 90 + 15; // seeded from 15vh to 105vh
        initialBatch.push(createBalloon(preSeededY));
      }
      setBalloons(initialBatch);

      // 2. Continually spawn new balloons from bottom edge
      spawnIntervalRef.current = setInterval(() => {
        setBalloons((prev) => {
          const newBalloon = createBalloon(115);
          return [...prev, newBalloon];
        });
      }, 160); // spawn rate

      // 3. 5 seconds complete trigger
      activeTimerRef.current = setTimeout(() => {
        if (spawnIntervalRef.current) {
          clearInterval(spawnIntervalRef.current);
          spawnIntervalRef.current = null;
        }
        onComplete();
      }, 5000);

    } else {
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

  // Clean list over time
  useEffect(() => {
    if (!isActive && balloons.length > 0) {
      const cleanup = setTimeout(() => {
        setBalloons([]);
      }, 6500); // Allow remaining floating balloons to finish and exits cleanly
      return () => clearTimeout(cleanup);
    }
  }, [isActive, balloons.length]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      <AnimatePresence>
        {balloons.map((balloon) => {
          const height = balloon.size * 1.3;
          return (
            <motion.div
              key={balloon.id}
              initial={{ 
                y: "115vh", 
                x: 0, 
                rotate: 0, 
                opacity: 0,
                scale: 0.85
              }}
              animate={{ 
                y: "-20vh", // Off-screen top
                x: [0, balloon.sway, -balloon.sway * 1.1, balloon.sway * 0.8, 0],
                rotate: [-6, 6, -5, 5, 0],
                opacity: [0, balloon.opacity, balloon.opacity, 0],
                scale: 1
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: balloon.duration,
                ease: "easeOut",
                times: [0, 0.08, 0.85, 0.95, 1],
              }}
              style={{
                position: "absolute",
                left: `${balloon.left}%`,
                color: balloon.color,
                width: `${balloon.size}px`,
                height: `${height + 40}px`, // extra space for balloon string
              }}
              className="filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] flex flex-col items-center"
            >
              <svg
                viewBox="0 0 100 140"
                style={{ width: `${balloon.size}px`, height: `${height}px` }}
                className="fill-current"
              >
                {/* Balloon Body */}
                <path d="M 50,10 C 20,10 10,40 10,70 C 10,95 40,115 50,115 C 60,115 90,95 90,70 C 90,40 80,10 50,10 Z" />
                
                {/* Glossy light reflection overlay */}
                <path 
                  d="M 32,28 Q 38,18 48,20" 
                  stroke="white" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  fill="none" 
                  opacity="0.3" 
                />
                
                {/* Triangular Knot */}
                <polygon points="45,115 55,115 50,123" />
                
                {/* Balloon String */}
                <path 
                  d="M 50,123 Q 44,136 52,148 T 46,162" 
                  stroke="#94a3b8" 
                  strokeWidth="1.75" 
                  fill="none" 
                  opacity="0.7" 
                />
              </svg>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
