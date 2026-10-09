import React from 'react';
import { APP_ASSETS } from '../../data/mockTravelData';
import { ArrowRight, ChevronRight, Sparkles, MapPin, ShieldCheck, Check } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = React.useState(0);

  const steps = [
    {
      step: 1,
      tagline: 'SMART DISCOVERY',
      title: 'Your journey starts here',
      description:
        'Discover iconic destinations across India and create personalised travel plans in one place.',
      image: APP_ASSETS.jaipurHawaMahal,
      alt: 'Hawa Mahal Palace of Winds in Jaipur Rajasthan India',
      highlightBadge: 'Incredible India · Verified Heritage Sites',
      icon: MapPin,
    },
    {
      step: 2,
      tagline: 'AI TRIP SYNTHESIS',
      title: 'Travel plans made for you',
      description:
        'Generate custom day-by-day itineraries tailored to royal palaces, serene backwaters, and Himalayan heights.',
      image: APP_ASSETS.keralaBackwaters,
      alt: 'Traditional Kerala Houseboat in Alleppey India',
      highlightBadge: 'AI Day-by-Day Route & Booking Planner',
      icon: Sparkles,
    },
    {
      step: 3,
      tagline: 'SEAMLESS EXECUTION',
      title: 'Organise & travel stress-free',
      description:
        'Live domestic flight & Vande Bharat train tracking, verified entry passes, and offline digital wallet.',
      image: APP_ASSETS.ladakhPangong,
      alt: 'Pangong Tso high-altitude lake in Ladakh India',
      highlightBadge: 'Verified Booking Passes & Advisory',
      icon: ShieldCheck,
    },
  ];

  const current = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-slate-950 text-white select-none">
      {/* Top Image Showcase (58% of screen) */}
      <div className="relative w-full h-[56%] shrink-0 overflow-hidden">
        <img
          key={current.image}
          src={current.image}
          alt={current.alt}
          className="w-full h-full object-cover object-center transition-all duration-700 ease-in-out scale-100"
          referrerPolicy="no-referrer"
        />

        {/* Cinematic Gradient Scrim (dark navy fade to text container) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-transparent to-transparent" />

        {/* Top Header: Step Indicator & Skip Button */}
        <div className="absolute top-4 left-0 right-0 px-6 flex items-center justify-between z-20">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-xs text-teal-300">
            <current.icon className="w-3.5 h-3.5 text-teal-400" />
            <span className="font-semibold tracking-wider text-[11px] uppercase">
              {current.tagline}
            </span>
          </div>

          <button
            onClick={onComplete}
            className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-black/30 backdrop-blur-md border border-white/10 transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Floating Highlight Pill on Image */}
        <div className="absolute bottom-6 left-6 right-6 z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md border border-teal-500/30 text-xs text-slate-200 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-teal-400" />
            <span className="text-[11px] font-medium text-slate-100">
              {current.highlightBadge}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Content Card (44% of screen) with White/Light Surface for readability */}
      <div className="flex-1 w-full bg-slate-900 text-white px-6 pt-5 pb-8 flex flex-col justify-between rounded-t-[32px] border-t border-slate-800 shadow-2xl relative z-10">
        {/* Pagination Dots */}
        <div className="flex items-center gap-2">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentStep
                  ? 'w-8 bg-teal-400'
                  : 'w-2 bg-slate-700 hover:bg-slate-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Copy Area */}
        <div className="space-y-2 mt-2">
          <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
            {current.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs">
            {current.description}
          </p>
        </div>

        {/* Navigation Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={handleNext}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
            {currentStep === steps.length - 1 ? (
              <Check className="w-4 h-4 stroke-[3]" />
            ) : (
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            )}
          </button>

          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
            <span>Step {currentStep + 1} of 3</span>
            <span className="text-teal-400 font-medium">NAVIGO Capstone</span>
          </div>
        </div>
      </div>
    </div>
  );
};
