import React from 'react';
import { NavigoLogo } from '../common/NavigoLogo';
import { APP_ASSETS } from '../../data/mockTravelData';
import { Compass, ArrowRight, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onContinue: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onContinue }) => {
  const [loadingProgress, setLoadingProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-slate-950 text-white select-none">
      {/* High-Resolution Minimal Premium Travel Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={APP_ASSETS.splashBg}
          alt="Mediterranean Aerial Coastline"
          className="w-full h-full object-cover scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Deep Dark Navy & Gradient Scrim for WCAG AA readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900/30 via-transparent to-transparent" />
      </div>

      {/* Top Status Area / Subdued Brand Indicator */}
      <div className="relative z-10 pt-6 px-6 flex justify-between items-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-teal-200">
          <Sparkles className="w-3 h-3 text-teal-300" />
          <span className="font-medium text-[11px] tracking-wide">AI-Powered Travel Platform</span>
        </div>
        <span className="text-xs text-slate-300 font-mono tracking-wider">v2.4</span>
      </div>

      {/* Center Brand Hero: Logo, Compass Icon & Tagline */}
      <div className="relative z-10 px-8 flex flex-col items-center text-center my-auto">
        {/* Animated Compass & Logo Emblem */}
        <div className="relative mb-6">
          <div className="absolute -inset-4 rounded-full bg-teal-400/20 blur-xl animate-pulse" />
          <div className="w-24 h-24 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-teal-500/40 p-4 shadow-2xl flex items-center justify-center">
            <NavigoLogo size="xl" showWordmark={false} />
          </div>
        </div>

        {/* Wordmark */}
        <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-2">
          NAVIGO
        </h1>

        {/* Tagline */}
        <p className="mt-2 text-lg font-medium text-teal-300 tracking-wide">
          “Plan smarter. Travel better.”
        </p>

        {/* Value Proposition Description */}
        <p className="mt-4 text-xs text-slate-300 max-w-xs leading-relaxed">
          Autonomous day-by-day itineraries, live price tracking, verified safety guides, and seamless booking wallet.
        </p>

        {/* Subtle Rotating Compass Affordance */}
        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400 font-medium">
          <Compass className="w-4 h-4 text-teal-400 animate-spin" style={{ animationDuration: '10s' }} />
          <span>Navigating destinations worldwide</span>
        </div>
      </div>

      {/* Bottom Loading Progress & Launch Action */}
      <div className="relative z-10 p-6 pb-10 space-y-4">
        {/* Loading Bar Concept */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] text-slate-300 font-medium">
            <span>Loading travel intelligence…</span>
            <span className="font-mono text-teal-300">{loadingProgress}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-teal-400 to-cyan-300 rounded-full transition-all duration-150 ease-out"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
        </div>

        {/* Launch Button */}
        <button
          onClick={onContinue}
          className="w-full h-12 rounded-xl bg-gradient-to-r from-teal-400 via-teal-500 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-500/25 active:scale-[0.98] transition-all cursor-pointer"
        >
          <span>Explore NAVIGO</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};
