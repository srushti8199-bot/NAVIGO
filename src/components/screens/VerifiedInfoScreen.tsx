import React from 'react';
import { INDIA_ADVISORY } from '../../data/mockTravelData';
import {
  ShieldCheck,
  Globe2,
  DollarSign,
  PhoneCall,
  HeartHandshake,
  CreditCard,
  CheckCircle2,
  ExternalLink,
  Info,
} from 'lucide-react';

export const VerifiedInfoScreen: React.FC = () => {
  const [usdAmount, setUsdAmount] = React.useState<number>(50);
  const inrAmount = Math.round(usdAmount * 84.2);

  return (
    <div className="w-full h-full overflow-y-auto bg-slate-50 text-slate-900 pb-20 no-scrollbar">
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xs">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-teal-700">
            Verified Travel Intel
          </span>
          <h2 className="text-base font-bold text-slate-900">
            {INDIA_ADVISORY.country} Entry & Advisory
          </h2>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
          <span>Govt Verified</span>
        </div>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Visa & Entry Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Visa Requirements</h3>
                <span className="text-[11px] text-teal-700 font-semibold">
                  {INDIA_ADVISORY.visaStatus}
                </span>
              </div>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono">
              E-Visa 72h
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {INDIA_ADVISORY.visaRequirement}
          </p>

          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600 flex items-center justify-between">
            <span>Passport Validity:</span>
            <span className="font-semibold text-slate-800">
              6 months validity & 2 blank pages required
            </span>
          </div>
        </div>

        {/* Currency & Live Converter */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Currency & FX Rate</h3>
                <span className="text-[11px] text-slate-500 font-mono">
                  {INDIA_ADVISORY.exchangeRate}
                </span>
              </div>
            </div>
            <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
              Live INR Rate
            </span>
          </div>

          {/* Interactive FX Converter */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-400 block font-semibold">USD ($)</span>
              <input
                type="number"
                value={usdAmount}
                onChange={(e) => setUsdAmount(Number(e.target.value) || 0)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 tabular-nums"
              />
            </div>
            <div className="p-2.5 bg-teal-50/60 rounded-xl border border-teal-200/80 space-y-1">
              <span className="text-[10px] text-teal-800 block font-semibold">Indian Rupee (₹)</span>
              <div className="h-8 flex items-center text-sm font-bold text-teal-950 tabular-nums px-2">
                ₹{inrAmount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900">Emergency Helplines (Pan-India)</h3>
              <span className="text-[11px] text-slate-500">24/7 National Emergency Services</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Unified National Helpline</span>
              <span className="font-extrabold text-slate-900 text-sm">112</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Tourist Infoline (Govt)</span>
              <span className="font-extrabold text-slate-900 text-sm">1363</span>
            </div>
          </div>
        </div>

        {/* Local Etiquette & Rules */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900">Local Etiquette & Digital Payments</h3>
              <span className="text-[11px] text-slate-500">Cultural & Transit Tips</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block mb-0.5">Tipping Practices:</span>
              <p>{INDIA_ADVISORY.tippingCulture}</p>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block mb-0.5">UPI & Local Transit:</span>
              <p>{INDIA_ADVISORY.transitTip}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
