import React from 'react';
import { Compass, Sparkles, Calendar, Ticket, User } from 'lucide-react';
import { ScreenId } from '../../types/travel';

interface BottomNavProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const tabs = [
    { id: 'discover' as ScreenId, label: 'Explore', icon: Compass },
    { id: 'planner' as ScreenId, label: 'AI Plan', icon: Sparkles, highlight: true },
    { id: 'itinerary' as ScreenId, label: 'Itinerary', icon: Calendar },
    { id: 'wallet' as ScreenId, label: 'Passes', icon: Ticket },
    { id: 'profile' as ScreenId, label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="w-full bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] shrink-0 z-40"
    >
      <div className="grid grid-cols-5 items-center justify-items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentScreen === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`min-h-[46px] min-w-[46px] w-full flex flex-col items-center justify-center rounded-xl transition-all duration-200 relative ${
                isActive
                  ? 'text-teal-700 font-semibold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.highlight && !isActive ? (
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-900 to-slate-800 text-teal-400 flex items-center justify-center shadow-md">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-medium tracking-tight mt-0.5 block">
                    {tab.label}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <div
                    className={`w-7 h-7 flex items-center justify-center rounded-lg transition-transform ${
                      isActive ? 'scale-110 text-teal-600 bg-teal-50' : ''
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[10px] tracking-tight mt-0.5 leading-none ${
                      isActive ? 'font-bold text-teal-700' : 'font-medium'
                    }`}
                  >
                    {tab.label}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
