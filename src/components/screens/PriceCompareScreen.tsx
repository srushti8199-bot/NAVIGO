import React from 'react';
import { SAMPLE_PRICE_ALERTS } from '../../data/mockTravelData';
import {
  TrendingDown,
  ArrowRight,
  Plane,
  Building,
  BellRing,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowUpRight,
  Filter,
} from 'lucide-react';

export const PriceCompareScreen: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'flights' | 'hotels'>('flights');
  const [alertActive, setAlertActive] = React.useState(true);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const flightDeals = [
    {
      airline: 'IndiGo Airlines',
      route: 'DEL ➔ JAI (Non-stop)',
      duration: '55m',
      price: 42,
      originalPrice: 65,
      saved: 23,
      rating: '4.8 · On-Time Leader',
      badge: 'Best Value & Instant Confirmation',
      isLowest: true,
    },
    {
      airline: 'Air India',
      route: 'DEL ➔ JAI (Non-stop)',
      duration: '55m',
      price: 48,
      originalPrice: 68,
      saved: 20,
      rating: '4.7 · Full Service',
      badge: '25kg Baggage & Hot Refreshments',
      isLowest: false,
    },
    {
      airline: 'Vande Bharat Express (Train)',
      route: 'New Delhi ➔ Jaipur Jn (Executive)',
      duration: '3h 45m',
      price: 21,
      originalPrice: 28,
      saved: 7,
      rating: '4.9 · High-Speed Rail',
      badge: 'Executive Recliner & Gourmet Meal',
      isLowest: false,
    },
  ];

  const hotelDeals = [
    {
      name: 'Samode Haveli Heritage Hotel',
      neighborhood: 'Old City, Jaipur',
      pricePerNight: 58,
      originalPrice: 75,
      saved: 17,
      rating: '4.9 (1,640 reviews)',
      amenities: 'Courtyard Pool · Heritage Architecture',
      isLowest: true,
    },
    {
      name: 'Rambagh Palace (The Taj Group)',
      neighborhood: 'Bhawani Singh Rd, Jaipur',
      pricePerNight: 280,
      originalPrice: 340,
      saved: 60,
      rating: '5.0 (#1 Palace in the World)',
      amenities: 'Peacock Gardens · Royal Butler',
      isLowest: false,
    },
    {
      name: 'Shahpura Haveli & Suites',
      neighborhood: 'Bani Park, Jaipur',
      pricePerNight: 42,
      originalPrice: 55,
      saved: 13,
      rating: '4.8 (920 reviews)',
      amenities: 'Rooftop Lounge · Traditional Kathak',
      isLowest: false,
    },
  ];

  const handleToggleAlert = () => {
    setAlertActive(!alertActive);
    setToastMessage(
      !alertActive
        ? 'Price tracker active! You will be notified on drops.'
        : 'Price tracking paused.'
    );
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-slate-50 text-slate-900 pb-20 no-scrollbar">
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xs">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-teal-700">
            NAVIGO Intelligence
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Price Radar & Deals
          </h2>
        </div>

        <button
          onClick={handleToggleAlert}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            alertActive
              ? 'bg-teal-50 border-teal-300 text-teal-900'
              : 'bg-slate-100 border-slate-200 text-slate-600'
          }`}
        >
          <BellRing className="w-3.5 h-3.5 text-teal-600" />
          <span>{alertActive ? 'Alerts On' : 'Alerts Off'}</span>
        </button>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-900 font-medium flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* AI Prediction Callout Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-4 text-white shadow-md space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-teal-400/20 text-teal-300 flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-teal-400" />
              </div>
              <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                Optimal Booking Window
              </span>
            </div>
            <span className="text-[11px] font-bold bg-teal-500/20 border border-teal-400/40 text-teal-300 px-2 py-0.5 rounded-md">
              94% AI Confidence
            </span>
          </div>

          <div>
            <h3 className="text-base font-bold text-white">
              Flights & Vande Bharat trains to Jaipur are at a 60-day seasonal low
            </h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Fares are predicted to rise by ~35% in November as pleasant winter tourist season kicks off.
            </p>
          </div>

          {/* Mini Price Sparkline Trajectory Indicator */}
          <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-[11px]">
            <div className="space-y-0.5">
              <span className="text-slate-400">Current Best Fare</span>
              <div className="text-sm font-bold text-white tabular-nums">$42 / ₹3,500</div>
            </div>
            <div className="text-right space-y-0.5">
              <span className="text-slate-400">Standard Winter Fare</span>
              <div className="text-sm font-medium text-slate-400 line-through tabular-nums">$65 / ₹5,450</div>
            </div>
          </div>
        </div>

        {/* Category Switcher: Flights vs Hotels */}
        <div className="flex bg-slate-200/80 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('flights')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'flights'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>Compare Flights (3)</span>
          </button>
          <button
            onClick={() => setActiveTab('hotels')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'hotels'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Compare Hotels (3)</span>
          </button>
        </div>

        {/* Results List */}
        {activeTab === 'flights' ? (
          <div className="space-y-3">
            {flightDeals.map((deal, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-4 border transition-all ${
                  deal.isLowest
                    ? 'border-teal-400/80 ring-1 ring-teal-400/40 shadow-xs'
                    : 'border-slate-200 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    {deal.isLowest && (
                      <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md inline-block mb-1">
                        ★ {deal.badge}
                      </span>
                    )}
                    <h4 className="text-sm font-bold text-slate-900">
                      {deal.airline}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {deal.route} · {deal.duration}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-slate-900 tabular-nums">
                      ${deal.price}
                    </div>
                    <div className="text-[10px] text-teal-700 font-semibold">
                      Save ${deal.saved}
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-medium">
                    {deal.rating}
                  </span>
                  <button
                    onClick={() => alert(`Redirecting to verified reservation on ${deal.airline}`)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Deal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {hotelDeals.map((hotel, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl p-4 border transition-all ${
                  hotel.isLowest
                    ? 'border-teal-400/80 ring-1 ring-teal-400/40 shadow-xs'
                    : 'border-slate-200 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    {hotel.isLowest && (
                      <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md inline-block mb-1">
                        ★ Lowest Rate Guarantee
                      </span>
                    )}
                    <h4 className="text-sm font-bold text-slate-900">
                      {hotel.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {hotel.neighborhood}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-slate-900 tabular-nums">
                      ${hotel.pricePerNight}
                    </div>
                    <div className="text-[10px] text-slate-400">/ night</div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-medium">
                    {hotel.amenities}
                  </span>
                  <button
                    onClick={() => alert(`Redirecting to verified booking for ${hotel.name}`)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Reserve</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
