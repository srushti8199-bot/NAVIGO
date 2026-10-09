import React from 'react';
import { SAMPLE_BOOKING_PASSES } from '../../data/mockTravelData';
import { BookingPass } from '../../types/travel';
import {
  Plane,
  Building,
  Train,
  QrCode,
  Download,
  Share2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

export const WalletScreen: React.FC = () => {
  const [passes, setPasses] = React.useState<BookingPass[]>(SAMPLE_BOOKING_PASSES);
  const [selectedPass, setSelectedPass] = React.useState<BookingPass | null>(null);

  const getPassIcon = (type: BookingPass['type']) => {
    switch (type) {
      case 'flight':
        return Plane;
      case 'hotel':
        return Building;
      case 'train':
        return Train;
      default:
        return QrCode;
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-slate-50 text-slate-900 pb-20 no-scrollbar">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xs">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-teal-700">
            Offline Travel Wallet
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Passes & Bookings
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
          <span>3 Passes Offline</span>
        </div>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Active Flight Boarding Pass (Top Priority) */}
        {passes.map((pass) => {
          const Icon = getPassIcon(pass.type);
          const isFlight = pass.type === 'flight';

          return (
            <div
              key={pass.id}
              onClick={() => setSelectedPass(pass)}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              {/* Pass Header Band */}
              <div
                className={`p-3.5 text-white flex items-center justify-between ${
                  isFlight
                    ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900'
                    : 'bg-gradient-to-r from-teal-900 via-teal-800 to-teal-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-teal-300" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-none">{pass.title}</h4>
                    <span className="text-[10px] text-teal-200 font-medium">
                      {pass.provider}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-teal-300 font-mono tracking-wider font-semibold">
                    {pass.confirmationCode}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-300 justify-end">
                    <CheckCircle2 className="w-3 h-3 text-teal-400" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>

              {/* Pass Route / Details */}
              <div className="p-4 space-y-3">
                {isFlight ? (
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
                          DEL
                        </div>
                        <div className="text-[10px] text-slate-500">New Delhi (IGI)</div>
                      </div>

                      <div className="flex flex-col items-center px-4">
                        <span className="text-[10px] font-mono text-slate-400">55 mins</span>
                        <div className="w-24 h-0.5 bg-slate-200 relative my-1">
                          <Plane className="w-3.5 h-3.5 text-teal-600 absolute left-1/2 -top-1.5 -translate-x-1/2" />
                        </div>
                        <span className="text-[10px] text-teal-700 font-bold">Non-Stop</span>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
                          JAI
                        </div>
                        <div className="text-[10px] text-slate-500">Jaipur Int'l</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-dashed border-slate-200 text-xs text-slate-700">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Date</span>
                        <span className="font-bold">Oct 12</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Gate / Term</span>
                        <span className="font-bold text-teal-700">{pass.gateOrFloor}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">Seat</span>
                        <span className="font-bold text-slate-900">{pass.seatOrRoom}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{pass.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{pass.subtitle}</p>
                      </div>
                      <span className="text-xs font-bold text-teal-700 font-mono">
                        {pass.seatOrRoom}
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-slate-600 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{pass.date}</span>
                    </div>
                  </div>
                )}

                {/* Perforated ticket tear cutouts */}
                <div className="relative pt-2">
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                      <QrCode className="w-4 h-4 text-slate-700" />
                      <span>Tap to present barcode at gate</span>
                    </div>
                    <span className="text-teal-700 font-bold text-xs group-hover:translate-x-1 transition-transform">
                      View Pass →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Interactive Pass Modal for Airport Gate Scanning */}
      {selectedPass && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPass(null)}
        >
          <div
            className="w-full max-w-xs bg-white rounded-3xl p-5 text-slate-900 space-y-4 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-700">
                  Digital Boarding Pass
                </span>
                <h3 className="text-base font-bold">{selectedPass.title}</h3>
              </div>
              <button
                onClick={() => setSelectedPass(null)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Confirmation:</span>
                <span className="font-bold text-slate-900 font-mono">
                  {selectedPass.confirmationCode}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Date & Time:</span>
                <span className="font-bold text-slate-900">
                  {selectedPass.date} · {selectedPass.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <span className="font-bold text-teal-700">
                  {selectedPass.gateOrFloor}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Seat / Assigned:</span>
                <span className="font-bold text-slate-900">
                  {selectedPass.seatOrRoom}
                </span>
              </div>
            </div>

            {/* Realistic Barcode / QR Code */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center text-center space-y-2">
              <div className="w-36 h-36 bg-white p-2 rounded-xl border border-slate-200 flex items-center justify-center shadow-xs">
                {/* SVG QR Code Simulation */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
                  <path d="M0 0h30v30H0zm6 6h18v18H6zm4 4h10v10H10zM70 0h30v30H70zm6 6h18v18H76zm4 4h10v10H80zM0 70h30v30H0zm6 6h18v18H6zm4 4h10v10H10zM40 10h10v10H40zm10 20h10v10H50zm-10 10h10v10H40zm20 0h10v10H60zm10-10h10v10H70zm-20 20h10v10H50zm10 10h10v10H60zm20-10h10v10H80zm0 20h10v10H80zm-40 0h10v10H40zm0-20h10v10H40zm50 0h10v10H90zm-70-10h10v10H20z" />
                </svg>
              </div>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                {selectedPass.confirmationCode}
              </span>
            </div>

            <button
              onClick={() => alert('Pass saved to Apple Wallet / Google Wallet')}
              className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save to Apple / Google Wallet</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
