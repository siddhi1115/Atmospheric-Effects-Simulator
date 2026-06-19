import { useEffect, useState } from "react";
import { Snowflake, Sparkles, Clock, Wind } from "lucide-react";
import SnowEffect from "./components/SnowEffect";
import BalloonEffect from "./components/BalloonEffect";

export default function App() {
  const [snowActive, setSnowActive] = useState(false);
  const [balloonsActive, setBalloonsActive] = useState(false);

  const [snowTimeRemaining, setSnowTimeRemaining] = useState(0);
  const [balloonTimeRemaining, setBalloonTimeRemaining] = useState(0);

  // High precision countdown timer for Snowflakes (5 seconds)
  useEffect(() => {
    if (snowActive) {
      setSnowTimeRemaining(5000);
      const start = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - start;
        const left = Math.max(0, 5000 - elapsed);
        setSnowTimeRemaining(left);
        if (left === 0) {
          setSnowActive(false);
          clearInterval(interval);
        }
      }, 16); // 60 FPS update for buttery smooth progress bars
      return () => clearInterval(interval);
    } else {
      setSnowTimeRemaining(0);
    }
  }, [snowActive]);

  // High precision countdown timer for Balloons (5 seconds)
  useEffect(() => {
    if (balloonsActive) {
      setBalloonTimeRemaining(5000);
      const start = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - start;
        const left = Math.max(0, 5000 - elapsed);
        setBalloonTimeRemaining(left);
        if (left === 0) {
          setBalloonsActive(false);
          clearInterval(interval);
        }
      }, 16);
      return () => clearInterval(interval);
    } else {
      setBalloonTimeRemaining(0);
    }
  }, [balloonsActive]);

  // Calculating percentage progress (shrinks from 100 to 0)
  const snowProgress = snowActive ? (snowTimeRemaining / 5000) * 100 : 0;
  const balloonProgress = balloonsActive ? (balloonTimeRemaining / 5000) * 100 : 0;

  // Render trigger helpers
  const handleTriggerSnow = () => {
    if (snowActive) {
      setSnowActive(false);
      setTimeout(() => setSnowActive(true), 10);
    } else {
      setSnowActive(true);
    }
  };

  const handleTriggerBalloons = () => {
    if (balloonsActive) {
      setBalloonsActive(false);
      setTimeout(() => setBalloonsActive(true), 10);
    } else {
      setBalloonsActive(true);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0B] text-[#D1D1D1] flex flex-col justify-between overflow-hidden font-sans select-none">
      {/* Visual Canvas Layers for falling/floating animations in the background */}
      <SnowEffect isActive={snowActive} onComplete={() => setSnowActive(false)} />
      <BalloonEffect isActive={balloonsActive} onComplete={() => setBalloonsActive(false)} />

      {/* Sophisticated Header - Vanguard Interiors Branding Style */}
      <nav className="w-full max-w-7xl mx-auto px-8 py-7 flex justify-between items-center border-b border-white/5 relative z-30">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-white/20 flex items-center justify-center bg-[#0A0A0B]/50">
            <span className="text-[10px] tracking-[0.25em] font-mono uppercase text-white font-semibold">V.I</span>
          </div>
          <div>
            <h1 className="text-sm tracking-[0.25em] uppercase font-light text-white font-display">
              Vanguard Interiors
            </h1>
            <p className="text-[9px] text-[#D1D1D1]/40 font-mono tracking-[0.3em] uppercase mt-0.5">
              Atmospheric Canvas
            </p>
          </div>
        </div>
        
        {/* Secondary navigational links embedded elegantly to respect full layout */}
        <div className="hidden md:flex gap-8 text-[10px] tracking-[0.3em] uppercase text-[#D1D1D1]/50 items-center">
          <span className="hover:text-white transition-colors cursor-pointer">Curations</span>
          <span className="text-white relative font-medium">
            Simulations
            <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-amber-500" />
          </span>
          <span className="hover:text-white transition-colors cursor-pointer">Archives</span>
        </div>
      </nav>

      {/* Main Control Panel Card centered perfectly within negative space */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-30">
        
        <div className="w-full max-w-xl text-center bg-[#0A0A0B]/80 backdrop-blur-sm p-8 sm:p-12 border border-white/10 shadow-2xl rounded-none relative">
          
          <span className="text-[10px] tracking-[0.4em] uppercase text-amber-500 mb-6 block font-mono font-semibold">
            Atmospheric Environment Module
          </span>
          
          <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6 italic font-light tracking-tight">
            Choose your essence.
          </h2>
          
          <p className="text-xs sm:text-sm leading-relaxed text-[#D1D1D1]/60 mb-10 px-0 sm:px-10 font-sans">
            Toggle the sensory parameters of the exhibition space. Each selection triggers a synchronized five-second atmospheric shift designed for formal visual engagement.
          </p>

          {/* Symmetrical Dual Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 justify-center">
            
            {/* 1. Snowflakes Option */}
            <button
              onClick={handleTriggerSnow}
              className={`group relative px-6 py-6 border transition-all duration-300 overflow-hidden text-center flex flex-col items-center justify-center gap-2 min-h-26 cursor-pointer ${
                snowActive
                  ? "border-white bg-white text-black"
                  : "border-white/20 bg-transparent text-white hover:border-white/60 hover:bg-white/5"
              }`}
            >
              {/* Countdown Progress Indicator */}
              {snowActive && (
                <div 
                  className="absolute bottom-0 inset-x-0 h-1 bg-black/20 transition-all duration-[16ms] ease-linear pointer-events-none"
                  style={{ width: `${snowProgress}%` }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <div className="flex items-center gap-2">
                  <Snowflake className={`w-4 h-4 transition-transform duration-1000 ${snowActive ? 'rotate-[360deg] text-black' : 'text-slate-300 group-hover:text-white'}`} />
                  <span className="font-semibold tracking-[0.3em] uppercase text-[11px] font-sans">
                    Snowflakes
                  </span>
                </div>
                <span className={`text-[9px] tracking-widest font-mono ${snowActive ? 'text-black/60 font-semibold' : 'text-[#D1D1D1]/40 group-hover:text-white/60'}`}>
                  {snowActive ? `ACTIVE • ${(snowTimeRemaining / 1000).toFixed(1)}s` : "DOWNWARD FLOW"}
                </span>
              </div>
            </button>

            {/* 2. Balloons Option */}
            <button
              onClick={handleTriggerBalloons}
              className={`group relative px-6 py-6 border transition-all duration-300 overflow-hidden text-center flex flex-col items-center justify-center gap-2 min-h-26 cursor-pointer ${
                balloonsActive
                  ? "border-white bg-white text-black"
                  : "border-white/20 bg-transparent text-white hover:border-white/60 hover:bg-white/5"
              }`}
            >
              {/* Countdown Progress Indicator */}
              {balloonsActive && (
                <div 
                  className="absolute bottom-0 inset-x-0 h-1 bg-black/20 transition-all duration-[16ms] ease-linear pointer-events-none"
                  style={{ width: `${balloonProgress}%` }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <div className="flex items-center gap-2">
                  <Wind className={`w-4 h-4 transition-transform duration-1000 ${balloonsActive ? 'translate-y-[-2px] text-black' : 'text-slate-300 group-hover:text-white'}`} />
                  <span className="font-semibold tracking-[0.3em] uppercase text-[11px] font-sans">
                    Balloons
                  </span>
                </div>
                <span className={`text-[9px] tracking-widest font-mono ${balloonsActive ? 'text-black/60 font-semibold' : 'text-[#D1D1D1]/40 group-hover:text-white/60'}`}>
                  {balloonsActive ? `ACTIVE • ${(balloonTimeRemaining / 1000).toFixed(1)}s` : "UPWARD RISE"}
                </span>
              </div>
            </button>

          </div>

        </div>

        {/* Big gorgeous watermark typography accent on the background */}
        <div className="absolute bottom-0 left-0 p-12 opacity-[0.03] pointer-events-none hidden lg:block">
          <div className="font-serif text-[160px] leading-none select-none tracking-tight italic">
            Formalism
          </div>
        </div>
      </main>

      {/* Styled Modern Professional Status Bar / Footer */}
      <footer className="w-full max-w-7xl mx-auto p-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[9px] tracking-[0.25em] uppercase text-[#D1D1D1]/40 gap-4 mt-auto">
        <div className="flex gap-6 font-mono">
          <span className="flex items-center gap-1.5">
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${snowActive || balloonsActive ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
            STATUS: {snowActive || balloonsActive ? "EMITTING" : "ACTIVE"}
          </span>
          <span>LOCATION: 40.7128° N, 74.0060° W</span>
        </div>
        <div className="font-mono">
          © 2026 Vanguard Atmosphere Corp
        </div>
      </footer>
    </div>
  );
}

