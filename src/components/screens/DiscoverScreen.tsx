import React from 'react';
import { Destination, ScreenId } from '../../types/travel';
import { FEATURED_DESTINATIONS } from '../../data/mockTravelData';
import { NavigoLogo } from '../common/NavigoLogo';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Clock,
  ArrowRight,
  TrendingDown,
  Bell,
  MapPin,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';

interface DiscoverScreenProps {
  onSelectDestination: (destination: Destination) => void;
  onLaunchPlanner: (destinationId?: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  onSelectDestination,
  onLaunchPlanner,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showNotificationSheet, setShowNotificationSheet] = React.useState(false);
  const [activeDetailDest, setActiveDetailDest] = React.useState<Destination | null>(null);

  const categories = ['All', 'Heritage', 'Himalayas', 'Backwaters', 'Lakes', 'Coastal', 'Spiritual'];

  const filteredDestinations = FEATURED_DESTINATIONS.filter((d) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.tagline.toLowerCase().includes(q) ||
      d.tags.some((tag) => tag.toLowerCase().includes(q));
    const matchesCategory =
      activeCategory === 'All' ||
      d.tags.some((tag) => tag.toLowerCase().includes(activeCategory.toLowerCase())) ||
      d.region.toLowerCase().includes(activeCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full h-full overflow-y-auto bg-slate-50 text-slate-900 pb-20 no-scrollbar">
      {/* Top App Bar (Sticky, 52px) */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 py-2.5 flex items-center justify-between shadow-xs">
        <NavigoLogo size="sm" showWordmark={true} variant="dark" />
        <div className="flex items-center gap-2">
          <button
            onClick={() => onLaunchPlanner()}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold hover:bg-teal-100 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>AI Plan</span>
          </button>
          <button
            onClick={() => setShowNotificationSheet(true)}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-slate-200 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-teal-500 rounded-full ring-2 ring-white" />
          </button>
        </div>
      </div>

      <div className="px-4 pt-4 space-y-5">
        {/* Header Greeting & Prompt */}
        <div className="space-y-1">
          <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
            Smart Discovery
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
            Where to next?
          </h2>
          <p className="text-xs text-slate-500">
            AI-curated destinations based on seasonal weather & budget trends.
          </p>
        </div>

        {/* Search Bar with Filter Trigger */}
        <div className="relative flex items-center">
          <div className="absolute left-3.5 text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Jaipur, Kerala, Ladakh, Varanasi, Goa…"
            className="w-full h-11 pl-10 pr-10 bg-white border border-slate-200 rounded-xl text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-xs text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* AI Travel Assistant Prompt Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-teal-400/20 text-teal-300 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-bold text-teal-300 tracking-wide uppercase">
                NAVIGO AI Travel Engine
              </span>
            </div>
            <h3 className="text-sm font-bold text-white">
              Generate a custom 5-day itinerary in 30 seconds
            </h3>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Personalised routing, verified local dining spots, and walking distances calculated autonomously.
            </p>
            <button
              onClick={() => onLaunchPlanner('jaipur')}
              className="mt-1 px-3.5 py-1.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs rounded-lg inline-flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <span>Build Custom Trip</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          {/* Subtle Graphic Glow */}
          <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />
        </div>

        {/* Featured Destinations Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              Curated For You
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {filteredDestinations.length} destinations
            </span>
          </div>

          <div className="space-y-4">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => onSelectDestination(dest)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-md transition-all cursor-pointer group"
              >
                {/* Image Aspect 4:3 with scrim */}
                <div className="relative w-full h-44 overflow-hidden">
                  <img
                    src={dest.imageUrl}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-slate-900/80 backdrop-blur-md text-teal-300 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-teal-500/30">
                      {dest.matchScore}% Match
                    </span>
                    <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-xs">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{dest.rating}</span>
                    </span>
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h4 className="text-lg font-bold tracking-tight">
                      {dest.name}, {dest.country}
                    </h4>
                    <p className="text-[11px] text-slate-200 line-clamp-1">
                      {dest.tagline}
                    </p>
                  </div>
                </div>

                {/* Card Content & Action Strip */}
                <div className="p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{dest.flightTimeFromHome} direct</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 tabular-nums">
                        ${dest.estimatedCostPerDay}
                      </span>
                      <span className="text-slate-400 text-[11px]"> / day avg</span>
                    </div>
                  </div>

                  {/* Clean unboxed tags with typographic separators */}
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <span>{dest.tags[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dest.tags[1]}</span>
                    <span aria-hidden="true">·</span>
                    <span>Best: {dest.bestSeason}</span>
                  </div>

                  <div className="pt-1 flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onLaunchPlanner(dest.id);
                      }}
                      className="flex-1 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                      <span>AI Plan This Trip</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDetailDest(dest);
                      }}
                      className="h-9 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Price Radar Widget */}
        <div
          onClick={() => onNavigate('price_compare')}
          className="bg-teal-50/70 border border-teal-200/80 rounded-2xl p-3.5 flex items-center justify-between cursor-pointer hover:bg-teal-50 transition-colors shadow-2xs"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center font-bold">
              <TrendingDown className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-teal-900">
                  Price Radar Alert
                </span>
                <span className="text-[10px] font-semibold bg-teal-200/80 text-teal-950 px-1.5 py-0.2 rounded">
                  -35% Drop
                </span>
              </div>
              <p className="text-[11px] text-teal-800 mt-0.5">
                Delhi to Jaipur flights & Vande Bharat hit seasonal low ($42 / ₹2,450)
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-teal-700" />
        </div>
      </div>

      {/* Notifications Drawer */}
      {showNotificationSheet && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end"
          onClick={() => setShowNotificationSheet(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 space-y-4 max-h-[80%] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto" />
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">
                Travel Notifications
              </h3>
              <button
                onClick={() => setShowNotificationSheet(false)}
                className="text-xs text-slate-500"
              >
                Done
              </button>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex gap-3 items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Flight Verified</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">IndiGo 6E 2132 on time. Gate 28B assigned at DEL Terminal 3.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">15 mins ago</span>
                </div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex gap-3 items-start">
                <TrendingDown className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Price Drop Alert</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">Kerala Houseboat stays in Alleppey dropped 25% for October window.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">2 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Destination Detail Bottom Drawer */}
      {activeDetailDest && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end"
          onClick={() => setActiveDetailDest(null)}
        >
          <div
            className="w-full bg-white rounded-t-3xl overflow-hidden max-h-[85%] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Image */}
            <div className="relative w-full h-48 shrink-0">
              <img
                src={activeDetailDest.imageUrl}
                alt={activeDetailDest.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              <button
                onClick={() => setActiveDetailDest(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
              >
                ✕
              </button>

              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[10px] font-bold text-teal-300 uppercase tracking-wider">
                  {activeDetailDest.region} · {activeDetailDest.country}
                </span>
                <h3 className="text-xl font-bold">{activeDetailDest.name}</h3>
              </div>
            </div>

            {/* Scrollable details */}
            <div className="p-4 space-y-4 overflow-y-auto no-scrollbar">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-teal-700">
                  {activeDetailDest.tagline}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeDetailDest.description}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block font-medium">Daily Budget</span>
                  <span className="font-bold text-slate-900 tabular-nums">${activeDetailDest.estimatedCostPerDay} / day</span>
                  <span className="text-[10px] text-slate-500 block">≈ ₹{Math.round(activeDetailDest.estimatedCostPerDay * 84.2)} INR</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block font-medium">Best Season</span>
                  <span className="font-bold text-slate-900">{activeDetailDest.bestSeason}</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block font-medium">Transit / Flight</span>
                  <span className="font-bold text-slate-900">{activeDetailDest.flightTimeFromHome}</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 block font-medium">Traveller Rating</span>
                  <span className="font-bold text-slate-900">⭐ {activeDetailDest.rating} / 5.0 ({activeDetailDest.reviews})</span>
                </div>
              </div>

              {/* Tag badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeDetailDest.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    const id = activeDetailDest.id;
                    setActiveDetailDest(null);
                    onLaunchPlanner(id);
                  }}
                  className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  <span>Build AI Itinerary for {activeDetailDest.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
