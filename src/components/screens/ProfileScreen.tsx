import React from 'react';
import {
  User,
  Settings,
  MapPin,
  Plane,
  Heart,
  Globe2,
  Leaf,
  ChevronRight,
  RotateCcw,
  Shield,
  CreditCard,
  Bell,
} from 'lucide-react';
import { ScreenId } from '../../types/travel';

interface ProfileScreenProps {
  onResetDemo: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onResetDemo,
  onNavigate,
}) => {
  return (
    <div className="w-full h-full overflow-y-auto bg-slate-50 text-slate-900 pb-20 no-scrollbar">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xs">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-teal-700">
            Account & Preferences
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Traveler Profile
          </h2>
        </div>

        <button
          onClick={() => alert('Settings sheet opened')}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* User Profile Header Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-4 text-white shadow-md flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-teal-500 text-slate-950 font-bold flex items-center justify-center text-xl shadow-lg ring-2 ring-teal-300/40">
            EV
          </div>
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-white">
              Elena Vance
            </h3>
            <p className="text-xs text-teal-300 font-medium">
              NAVIGO Explorer Club · Platinum
            </p>
            <p className="text-[11px] text-slate-400">
              Home base: San Francisco (SFO)
            </p>
          </div>
        </div>

        {/* Travel Stats Grid */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white p-3 rounded-2xl border border-slate-200/90 text-center shadow-2xs">
            <span className="text-[10px] text-slate-400 font-semibold block">Countries</span>
            <span className="text-lg font-extrabold text-slate-900 tabular-nums">14</span>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-slate-200/90 text-center shadow-2xs">
            <span className="text-[10px] text-slate-400 font-semibold block">Miles</span>
            <span className="text-lg font-extrabold text-teal-700 tabular-nums">38.4k</span>
          </div>
          <div className="bg-white p-3 rounded-2xl border border-slate-200/90 text-center shadow-2xs">
            <span className="text-[10px] text-slate-400 font-semibold block">Trips Planned</span>
            <span className="text-lg font-extrabold text-slate-900 tabular-nums">6</span>
          </div>
        </div>

        {/* Navigation List Preferences */}
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs divide-y divide-slate-100">
          <button
            onClick={() => onNavigate('wallet')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <Plane className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Upcoming Trips & Passes</span>
                <span className="text-[11px] text-slate-500">Jaipur in 3 days · 3 digital passes</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => onNavigate('price_compare')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Active Price Radars</span>
                <span className="text-[11px] text-slate-500">Tracking Delhi ➔ Jaipur and Mumbai ➔ Kochi</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => onNavigate('verified_info')}
            className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Passport & Travel Safety</span>
                <span className="text-[11px] text-slate-500">Passport verified · India Tourist E-Visa Active</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Eco Travel Impact Card */}
        <div className="p-3.5 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-950 block">Carbon Offset Active</span>
              <span className="text-[11px] text-emerald-800">100% of flights offset via certified reforestation</span>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-900">Active</span>
        </div>

        {/* Capstone Reset Demo Action */}
        <div className="pt-2">
          <button
            onClick={onResetDemo}
            className="w-full h-11 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo & Replay Splash Flow</span>
          </button>
          <span className="text-[10px] text-slate-400 text-center block mt-1.5">
            NAVIGO · University Capstone Project Presentation 2026
          </span>
        </div>
      </div>
    </div>
  );
};
