import React from 'react';
import { ScreenId } from '../../types/travel';
import { FEATURED_DESTINATIONS } from '../../data/mockTravelData';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Users,
  DollarSign,
  Compass,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
} from 'lucide-react';

interface PlannerWizardScreenProps {
  initialDestinationId?: string;
  onGenerateComplete: (tripDetails: {
    destinationName: string;
    daysCount: number;
    party: string;
    budget: string;
    style: string;
  }) => void;
  onCancel: () => void;
}

export const PlannerWizardScreen: React.FC<PlannerWizardScreenProps> = ({
  initialDestinationId = 'jaipur',
  onGenerateComplete,
  onCancel,
}) => {
  const [step, setStep] = React.useState(1);
  const [destination, setDestination] = React.useState(initialDestinationId);
  const [daysCount, setDaysCount] = React.useState(5);
  const [partyType, setPartyType] = React.useState('Solo Traveler');
  const [budgetTier, setBudgetTier] = React.useState('Moderate ($$)');
  const [travelStyle, setTravelStyle] = React.useState('Culture & Foodie');
  const [customPrompt, setCustomPrompt] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generationStage, setGenerationStage] = React.useState(0);

  const partyOptions = [
    { id: 'Solo Traveler', label: 'Solo Traveler', desc: 'Curated for personal discovery & safety across India' },
    { id: 'Romantic Couple', label: 'Couple', desc: 'Heritage havelis, lake sunsets & candlelight dining' },
    { id: 'Friends Group', label: 'Friends Group', desc: 'Road trips, beach cafes, and Himalayan treks' },
    { id: 'Family with Kids', label: 'Family', desc: 'Comfortable tempo, private chauffeur & family suites' },
  ];

  const budgetOptions = [
    { id: 'Economy ($)', label: 'Backpacker / Economy ($)', desc: 'Hostels, local trains & authentic thalis (~₹1,500–2,500/day)' },
    { id: 'Moderate ($$)', label: 'Heritage Boutique ($$)', desc: 'Character havelis, AC trains & fine dining (~₹4,000–7,000/day)' },
    { id: 'Luxury ($$$)', label: 'Royal Luxury ($$$)', desc: '5-star heritage palaces (Taj / Oberoi) & private guides (~₹18,000+/day)' },
  ];

  const styleOptions = [
    { id: 'Culture & Foodie', label: 'Royal Heritage & Foodie', desc: 'Forts, palaces, spice markets & royal Rajasthani feasts' },
    { id: 'Scenic & Nature', label: 'Scenic Backwaters & Hills', desc: 'Houseboats, spice plantations, tea hills & valleys' },
    { id: 'Himalayan Adventure', label: 'Himalayan High Altitude', desc: 'Mountain passes, monasteries, azure lakes & biking' },
    { id: 'Spiritual & Ghats', label: 'Spiritual Ghats & Yoga', desc: 'Ancient river ceremonies, temple walks & wellness' },
  ];

  const handleStartGeneration = () => {
    setIsGenerating(true);
    setGenerationStage(0);

    const stages = [
      'Querying historical weather & seasonal peak hours…',
      'Clustering landmarks to minimize daily transit…',
      'Matching verified artisan dining & reservation slots…',
      'Optimizing pedestrian routes & calculating daily budget…',
      'Finalizing your personalized NAVIGO itinerary!',
    ];

    stages.forEach((_, idx) => {
      setTimeout(() => {
        setGenerationStage(idx);
        if (idx === stages.length - 1) {
          setTimeout(() => {
            setIsGenerating(false);
            const selectedDest = FEATURED_DESTINATIONS.find((d) => d.id === destination);
            onGenerateComplete({
              destinationName: selectedDest ? `${selectedDest.name}, ${selectedDest.country}` : 'Jaipur, Rajasthan, India',
              daysCount,
              party: partyType,
              budget: budgetTier,
              style: travelStyle,
            });
          }, 800);
        }
      }, (idx + 1) * 600);
    });
  };

  if (isGenerating) {
    const stageTitles = [
      'Scanning destination coordinates…',
      'Clustering neighborhood attractions…',
      'Selecting verified Michelin & local spots…',
      'Calculating walking distances…',
      'Synthesizing day-by-day smart itinerary…',
    ];

    return (
      <div className="w-full h-full bg-slate-950 text-white flex flex-col justify-center items-center px-6 text-center select-none">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-teal-500/40 flex items-center justify-center shadow-2xl relative">
            <Sparkles className="w-8 h-8 text-teal-400 animate-pulse" />
          </div>
          <div className="absolute -inset-4 rounded-full bg-teal-500/20 blur-xl animate-pulse" />
        </div>

        <span className="text-xs font-semibold tracking-wider text-teal-400 uppercase">
          NAVIGO AI Engine
        </span>
        <h3 className="text-xl font-bold text-white mt-1">
          Crafting Your Trip
        </h3>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">
          Synthesizing optimal day-by-day routes and verified bookings for {daysCount} days.
        </p>

        {/* Real-time Stage Progression */}
        <div className="w-full max-w-xs mt-8 space-y-3 text-left">
          {stageTitles.map((title, idx) => {
            const isDone = generationStage > idx;
            const isCurrent = generationStage === idx;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2.5 text-xs transition-opacity duration-300 ${
                  isDone
                    ? 'text-teal-300'
                    : isCurrent
                    ? 'text-white font-semibold'
                    : 'text-slate-600'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                ) : isCurrent ? (
                  <div className="w-4 h-4 rounded-full border-2 border-teal-400 border-t-transparent animate-spin shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                )}
                <span className="truncate">{title}</span>
              </div>
            );
          })}
        </div>

        {/* Overall progress bar */}
        <div className="w-full max-w-xs h-1.5 bg-slate-800 rounded-full mt-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-500 ease-out"
            style={{ width: `${((generationStage + 1) / 5) * 100}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-50 text-slate-900 flex flex-col justify-between overflow-hidden">
      {/* Top Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-200"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onCancel}
              className="text-xs text-slate-500 hover:text-slate-800 font-medium"
            >
              Cancel
            </button>
          )}
          <h2 className="text-sm font-bold text-slate-900">
            AI Trip Planner
          </h2>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-500 font-mono">
          <span>Step {step}</span>
          <span>/</span>
          <span>4</span>
        </div>
      </div>

      {/* Main Wizard Form Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 no-scrollbar">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Destination & Duration
              </span>
              <h3 className="text-xl font-extrabold text-slate-950 mt-0.5">
                Where are you heading?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Choose a verified destination or customize your route.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Select Destination</label>
                <span className="text-[11px] text-teal-700 font-medium">
                  {FEATURED_DESTINATIONS.length} Indian destinations
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto no-scrollbar p-0.5 border border-slate-200/60 rounded-xl bg-slate-100/40">
                {FEATURED_DESTINATIONS.map((dest) => (
                  <button
                    key={dest.id}
                    onClick={() => setDestination(dest.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      destination === dest.id
                        ? 'border-teal-500 bg-teal-50/90 ring-1 ring-teal-500 text-slate-900 shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs truncate">{dest.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">{dest.region}</div>
                    <div className="text-[10px] text-teal-700 font-semibold mt-1">
                      {dest.matchScore}% Match · ${dest.estimatedCostPerDay}/d
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-700">Trip Duration</label>
                <span className="text-xs font-bold text-teal-700 font-mono">
                  {daysCount} Days
                </span>
              </div>
              <div className="flex items-center gap-2">
                {[3, 5, 7, 10].map((count) => (
                  <button
                    key={count}
                    onClick={() => setDaysCount(count)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors ${
                      daysCount === count
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {count} Days
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Travel Party
              </span>
              <h3 className="text-xl font-extrabold text-slate-950 mt-0.5">
                Who is traveling with you?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                NAVIGO adjusts itinerary tempo and dining settings to match.
              </p>
            </div>

            <div className="space-y-2">
              {partyOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setPartyType(opt.id)}
                  className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                    partyType === opt.id
                      ? 'border-teal-500 bg-teal-50/70 ring-1 ring-teal-500 shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs text-slate-900">{opt.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</div>
                  </div>
                  {partyType === opt.id && (
                    <Check className="w-4 h-4 text-teal-600 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Budget Tier
              </span>
              <h3 className="text-xl font-extrabold text-slate-950 mt-0.5">
                What is your target budget?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Guides activities, accommodation, and dining selections.
              </p>
            </div>

            <div className="space-y-2">
              {budgetOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setBudgetTier(opt.id)}
                  className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                    budgetTier === opt.id
                      ? 'border-teal-500 bg-teal-50/70 ring-1 ring-teal-500 shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs text-slate-900">{opt.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</div>
                  </div>
                  {budgetTier === opt.id && (
                    <Check className="w-4 h-4 text-teal-600 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Vibe & Special Requests
              </span>
              <h3 className="text-xl font-extrabold text-slate-950 mt-0.5">
                What travel style do you love?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Personalize your experience with custom preferences.
              </p>
            </div>

            <div className="space-y-2">
              {styleOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setTravelStyle(opt.id)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    travelStyle === opt.id
                      ? 'border-teal-500 bg-teal-50/70 ring-1 ring-teal-500 shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs text-slate-900">{opt.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</div>
                  </div>
                  {travelStyle === opt.id && (
                    <Check className="w-4 h-4 text-teal-600 shrink-0" />
                  )}
                </button>
              ))}
            </div>

            {/* Special AI Prompt instructions */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold text-slate-700">
                Any specific interests or must-see places? (Optional)
              </label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., Include specialty coffee roasters, vintage stores, and sunset rooftop spots."
                className="w-full h-18 p-2.5 bg-white border border-slate-200 rounded-xl text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Wizard Controls */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0">
        {step < 4 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleStartGeneration}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-teal-500/20 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Smart Itinerary</span>
          </button>
        )}
      </div>
    </div>
  );
};
