import React from 'react';
import { ScreenId } from '../../types/travel';
import { Smartphone, Monitor, Sparkles, Layers, Info, CheckCircle2 } from 'lucide-react';

interface PresentationBarProps {
  currentScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  frameType: 'iphone' | 'android' | 'fullscreen';
  onChangeFrame: (frame: 'iphone' | 'android' | 'fullscreen') => void;
}

export const PresentationBar: React.FC<PresentationBarProps> = ({
  currentScreen,
  onSelectScreen,
  frameType,
  onChangeFrame,
}) => {
  const [showInfoModal, setShowInfoModal] = React.useState(false);

  const screens: { id: ScreenId; label: string; number: string }[] = [
    { id: 'splash', label: '1. Splash', number: '01' },
    { id: 'onboarding', label: '2. Onboard', number: '02' },
    { id: 'discover', label: '3. Explore', number: '03' },
    { id: 'planner', label: '4. AI Planner', number: '04' },
    { id: 'itinerary', label: '5. Itinerary', number: '05' },
    { id: 'price_compare', label: '6. Price Radar', number: '06' },
    { id: 'wallet', label: '7. Wallet Passes', number: '07' },
    { id: 'verified_info', label: '8. Advisory', number: '08' },
    { id: 'profile', label: '9. Profile', number: '09' },
  ];

  return (
    <>
      <header className="w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-lg z-50">
        {/* Brand & Project Tag */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
              NAVIGO <span className="text-slate-400 font-normal text-xs">· Capstone Project</span>
            </h1>
          </div>
          <span className="hidden sm:inline-block text-[11px] text-teal-300 bg-teal-950/60 border border-teal-800/80 px-2 py-0.5 rounded">
            390 × 844 Mobile Spec
          </span>
        </div>

        {/* Screen Quick-Jump Navigation Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
          {screens.map((s) => {
            const isActive = currentScreen === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSelectScreen(s.id)}
                className={`text-xs px-2.5 py-1 rounded-md transition-all whitespace-nowrap flex items-center gap-1 ${
                  isActive
                    ? 'bg-teal-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Right Action Tools: Device Frame Toggle & Project Specs */}
        <div className="flex items-center gap-2">
          {/* Device Frame Switcher */}
          <div className="flex items-center bg-slate-800/90 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => onChangeFrame('iphone')}
              title="iPhone 15 Pro (390x844)"
              className={`p-1.5 rounded text-xs flex items-center gap-1 transition-colors ${
                frameType === 'iphone' ? 'bg-teal-500 text-slate-950 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden md:inline">iOS</span>
            </button>
            <button
              onClick={() => onChangeFrame('android')}
              title="Android Pixel (390x844)"
              className={`p-1.5 rounded text-xs flex items-center gap-1 transition-colors ${
                frameType === 'android' ? 'bg-teal-500 text-slate-950 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Android</span>
            </button>
            <button
              onClick={() => onChangeFrame('fullscreen')}
              title="Fullscreen Mobile Canvas"
              className={`p-1.5 rounded text-xs flex items-center gap-1 transition-colors ${
                frameType === 'fullscreen' ? 'bg-teal-500 text-slate-950 font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Fit</span>
            </button>
          </div>

          {/* Capstone Brief Button */}
          <button
            onClick={() => setShowInfoModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
          >
            <Info className="w-3.5 h-3.5 text-teal-400" />
            <span className="hidden sm:inline">Capstone Info</span>
          </button>
        </div>
      </header>

      {/* Capstone Project Overview Modal for University Presentation */}
      {showInfoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowInfoModal(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 text-slate-200 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-teal-400 font-semibold">
                  University Capstone Project
                </span>
                <h2 className="text-xl font-bold text-white mt-1">
                  NAVIGO: Smart Travel Planning Platform
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  “Plan smarter. Travel better.”
                </p>
              </div>
              <button
                onClick={() => setShowInfoModal(false)}
                className="text-slate-400 hover:text-white text-sm p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-300">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-2">
                <div className="flex items-center gap-2 text-teal-400 font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>Key Innovation Pillars</span>
                </div>
                <ul className="space-y-1.5 text-slate-300">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>AI Itinerary Generation:</strong> Dynamic scheduling based on traveler style, budget tier, and real geographical coordinates.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Price Intelligence Hub:</strong> Historical price variance and AI prediction for optimal flight & hotel booking windows.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Unified Travel Wallet:</strong> Offline-ready boarding passes, hotel reservations, and emergency travel verification badges.</span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 bg-slate-800/50 rounded-lg border border-slate-700/60">
                  <div className="text-slate-400">Design Specification</div>
                  <div className="font-semibold text-white mt-0.5">390 × 844 Mobile Frame</div>
                  <div className="text-slate-400 mt-1">8px Grid System · WCAG AA</div>
                </div>
                <div className="p-2.5 bg-slate-800/50 rounded-lg border border-slate-700/60">
                  <div className="text-slate-400">Brand Identity</div>
                  <div className="font-semibold text-white mt-0.5">Navy & Cyan/Teal</div>
                  <div className="text-slate-400 mt-1">Pin + Compass Gyro Mark</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowInfoModal(false)}
                className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold rounded-lg text-xs transition-colors"
              >
                Close & Return to App
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
