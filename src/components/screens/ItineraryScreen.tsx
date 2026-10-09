import React from 'react';
import { SAMPLE_JAIPUR_ITINERARY } from '../../data/mockTravelData';
import { Activity, ItineraryDay } from '../../types/travel';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Map,
  List,
  CheckCircle2,
  DollarSign,
  Sun,
  CloudSun,
  Navigation,
  Utensils,
  Landmark,
  Compass,
  Footprints,
  Info,
  ChevronRight,
  RefreshCw,
  Share2,
} from 'lucide-react';

interface ItineraryScreenProps {
  onBackToExplore?: () => void;
  onOpenPriceRadar?: () => void;
}

export const ItineraryScreen: React.FC<ItineraryScreenProps> = ({
  onBackToExplore,
  onOpenPriceRadar,
}) => {
  const [itinerary, setItinerary] = React.useState<ItineraryDay[]>(SAMPLE_JAIPUR_ITINERARY);
  const [selectedDayIndex, setSelectedDayIndex] = React.useState(0);
  const [viewMode, setViewMode] = React.useState<'list' | 'map'>('list');
  const [activeActivity, setActiveActivity] = React.useState<Activity | null>(null);
  const [swapFeedback, setSwapFeedback] = React.useState<string | null>(null);

  const currentDay = itinerary[selectedDayIndex] || itinerary[0];

  const handleSwapActivity = (actId: string) => {
    setSwapFeedback('Finding AI alternative for this time slot…');
    setTimeout(() => {
      setItinerary((prev) => {
        return prev.map((d, dIdx) => {
          if (dIdx !== selectedDayIndex) return d;
          return {
            ...d,
            activities: d.activities.map((a) => {
              if (a.id === actId) {
                return {
                  ...a,
                  title: 'Alternative: Chokhi Dhani Ethnic Cultural Village',
                  description: 'Authentic Rajasthani folk dance, camel rides, puppet shows, and grand royal sit-down feast.',
                  category: 'food' as const,
                  cost: 14,
                  rating: 4.88,
                };
              }
              return a;
            }),
          };
        });
      });
      setSwapFeedback('Replaced with verified local alternative!');
      setTimeout(() => setSwapFeedback(null), 2500);
    }, 600);
  };

  const getCategoryIcon = (category: Activity['category']) => {
    switch (category) {
      case 'food':
        return Utensils;
      case 'culture':
        return Landmark;
      case 'transit':
        return Navigation;
      case 'relaxation':
        return Compass;
      default:
        return MapPin;
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-slate-50 text-slate-900 pb-20 no-scrollbar">
      {/* Sticky Header with Trip Overview */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-2.5 flex items-center justify-between shadow-2xs">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-teal-700">
            Smart Itinerary
          </span>
          <h2 className="text-base font-bold text-slate-900 leading-tight">
            Jaipur Royal Rajasthan Discovery
          </h2>
        </div>

        {/* View Mode Switcher (List vs Map) */}
        <div className="flex items-center gap-1.5">
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                viewMode === 'list' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-500'
              }`}
              title="List view"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                viewMode === 'map' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-500'
              }`}
              title="Interactive map route"
            >
              <Map className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => alert('Trip link copied to clipboard!')}
            className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200"
            title="Share Itinerary"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="px-4 pt-3 space-y-4">
        {/* Horizontal Day Selector Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {itinerary.map((d, idx) => {
            const isSelected = selectedDayIndex === idx;
            return (
              <button
                key={d.dayNumber}
                onClick={() => setSelectedDayIndex(idx)}
                className={`flex flex-col items-center min-w-[76px] py-2 px-2.5 rounded-xl border text-center transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm ring-1 ring-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="text-[10px] uppercase font-bold tracking-tight opacity-75">
                  Day {d.dayNumber}
                </span>
                <span className="text-xs font-bold mt-0.5">
                  {d.date.split(',')[0]}
                </span>
                <span className="text-[10px] text-teal-400 font-medium tabular-nums mt-0.5">
                  ${d.totalEstimatedCost}
                </span>
              </button>
            );
          })}
        </div>

        {/* Day Metric & Weather Glance */}
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs space-y-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {currentDay.title}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {currentDay.theme}
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 text-xs font-semibold">
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>{currentDay.weather.temp}°C</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-100 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <Footprints className="w-3.5 h-3.5 text-teal-600" />
              <span className="tabular-nums font-semibold text-slate-800">
                {currentDay.walkingDistanceKm} km
              </span>
              <span className="text-slate-400">walk</span>
            </div>
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-teal-600" />
              <span className="tabular-nums font-semibold text-slate-800">
                ${currentDay.totalEstimatedCost}
              </span>
              <span className="text-slate-400">est.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-600" />
              <span className="font-semibold text-slate-800">
                {currentDay.activities.length} stops
              </span>
            </div>
          </div>
        </div>

        {/* Feedback message for dynamic swaps */}
        {swapFeedback && (
          <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs font-medium flex items-center gap-2 animate-fadeIn">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-spin" />
            <span>{swapFeedback}</span>
          </div>
        )}

        {/* View Mode: List vs Map */}
        {viewMode === 'list' ? (
          /* Chronological Timeline Cards */
          <div className="space-y-3 relative before:absolute before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
            {currentDay.activities.map((act, index) => {
              const Icon = getCategoryIcon(act.category);

              return (
                <div
                  key={act.id}
                  onClick={() => setActiveActivity(act)}
                  className="relative pl-10 cursor-pointer group"
                >
                  {/* Timeline Node Point */}
                  <div className="absolute left-2.5 top-3.5 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-900 shadow-2xs group-hover:border-teal-500 transition-colors">
                    {index + 1}
                  </div>

                  {/* Activity Card */}
                  <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs group-hover:shadow-xs transition-all space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-teal-700 font-mono">
                            {act.time}
                          </span>
                          {act.isVerified && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.2 rounded font-medium">
                              <CheckCircle2 className="w-2.5 h-2.5 text-teal-600" />
                              Verified
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                          {act.title}
                        </h4>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-slate-900 tabular-nums">
                          {act.cost === 0 ? 'Free' : `$${act.cost}`}
                        </span>
                        <span className="block text-[10px] text-slate-400 font-mono">
                          {act.duration}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {act.description}
                    </p>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[11px] text-slate-500">
                      <div className="flex items-center gap-1 truncate max-w-[190px]">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{act.location}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSwapActivity(act.id);
                          }}
                          className="text-[10px] font-medium text-slate-500 hover:text-teal-700 flex items-center gap-0.5"
                          title="Swap with AI"
                        >
                          <RefreshCw className="w-2.5 h-2.5" />
                          <span>Swap</span>
                        </button>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Interactive Map Schematic View */
          <div className="bg-slate-900 rounded-2xl p-4 text-white space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-teal-400">
                <Navigation className="w-4 h-4" />
                <span>Jaipur Royal Route Simulation</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                4 Heritage Waypoints Active
              </span>
            </div>

            {/* Stylized Vector Route Canvas */}
            <div className="relative w-full h-56 bg-slate-950 rounded-xl border border-slate-800 p-3 overflow-hidden flex flex-col justify-between">
              {/* Map grid lines */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Waypoint 1: Samode Haveli */}
              <div className="absolute top-6 left-8 flex items-center gap-2 z-10">
                <div className="w-6 h-6 rounded-full bg-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-lg">
                  1
                </div>
                <span className="text-[10px] font-bold bg-slate-900/90 px-2 py-0.5 rounded border border-slate-700">
                  Samode Haveli
                </span>
              </div>

              {/* Waypoint 2: City Palace */}
              <div className="absolute top-16 left-32 flex items-center gap-2 z-10">
                <div className="w-6 h-6 rounded-full bg-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-lg">
                  2
                </div>
                <span className="text-[10px] font-bold bg-slate-900/90 px-2 py-0.5 rounded border border-slate-700">
                  City Palace & Jantar Mantar
                </span>
              </div>

              {/* Waypoint 3: LMB Johari Bazaar */}
              <div className="absolute top-28 left-20 flex items-center gap-2 z-10">
                <div className="w-6 h-6 rounded-full bg-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-lg">
                  3
                </div>
                <span className="text-[10px] font-bold bg-slate-900/90 px-2 py-0.5 rounded border border-slate-700">
                  LMB Johari Bazaar
                </span>
              </div>

              {/* Waypoint 4: Nahargarh Fort */}
              <div className="absolute bottom-6 right-10 flex items-center gap-2 z-10">
                <div className="w-6 h-6 rounded-full bg-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-lg">
                  4
                </div>
                <span className="text-[10px] font-bold bg-slate-900/90 px-2 py-0.5 rounded border border-slate-700">
                  Nahargarh Sunset Ramparts
                </span>
              </div>

              {/* Route Connecting SVG Path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d="M 45 36 Q 90 40 140 76 T 100 124 T 270 190"
                  fill="none"
                  stroke="#00F5D4"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              Route clustered into Old Pink City walled sector and Aravalli hill ramparts, saving 40 minutes in traffic.
            </p>
          </div>
        )}
      </div>

      {/* Activity Detail Bottom Drawer */}
      {activeActivity && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
          onClick={() => setActiveActivity(null)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 space-y-4 max-h-[85%] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto" />

            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] font-bold text-teal-700 font-mono">
                  {activeActivity.time} · {activeActivity.duration}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {activeActivity.title}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {activeActivity.location}
                </p>
              </div>
              <button
                onClick={() => setActiveActivity(null)}
                className="text-xs text-slate-400 hover:text-slate-600 p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-2">
              <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-teal-600" />
                <span>Insider Travel Guidance</span>
              </div>
              <p>{activeActivity.description}</p>
              <div className="pt-1 text-[11px] text-slate-500">
                ⭐ Rated {activeActivity.rating}/5.0 by {activeActivity.reviewCount} travelers
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => {
                  alert(`Directions opened in NAVIGO Navigation Map for ${activeActivity.location}`);
                  setActiveActivity(null);
                }}
                className="flex-1 h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Navigate (Transit)</span>
              </button>
              <button
                onClick={() => {
                  handleSwapActivity(activeActivity.id);
                  setActiveActivity(null);
                }}
                className="px-4 h-11 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Swap</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
