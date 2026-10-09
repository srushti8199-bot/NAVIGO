import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
  frameType?: 'iphone' | 'android' | 'fullscreen';
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  children,
  frameType = 'iphone',
}) => {
  const [currentTime, setCurrentTime] = React.useState('09:41');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  if (frameType === 'fullscreen') {
    return (
      <div className="w-full max-w-md mx-auto min-h-screen bg-slate-50 text-slate-900 shadow-2xl relative flex flex-col">
        {children}
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center p-2 sm:p-6 lg:p-8">
      {/* Outer Phone Shell - 390 x 844 Standard Viewport */}
      <div
        className="relative bg-slate-900 rounded-[50px] p-3 shadow-2xl ring-1 ring-slate-800 transition-all duration-300"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Physical Button Accents */}
        <div className="absolute -left-[6px] top-28 w-[4px] h-10 bg-slate-700 rounded-l-sm" />
        <div className="absolute -left-[6px] top-42 w-[4px] h-14 bg-slate-700 rounded-l-sm" />
        <div className="absolute -left-[6px] top-60 w-[4px] h-14 bg-slate-700 rounded-l-sm" />
        <div className="absolute -right-[6px] top-36 w-[4px] h-18 bg-slate-700 rounded-r-sm" />

        {/* Inner Phone Screen Container (390px x 844px) */}
        <div
          className="relative w-[390px] h-[844px] bg-slate-50 text-slate-900 rounded-[42px] overflow-hidden flex flex-col border border-slate-800/80 shadow-inner"
        >
          {/* Top Status Bar & Notch / Dynamic Island */}
          <div className="relative z-50 w-full h-11 px-7 flex items-center justify-between text-xs font-semibold select-none pointer-events-none text-slate-900 bg-transparent">
            {/* Clock */}
            <span className="text-[13px] tracking-tight">{currentTime}</span>

            {/* Dynamic Island / Punch Hole */}
            {frameType === 'iphone' ? (
              <div className="absolute left-1/2 -translate-x-1/2 top-2 w-[114px] h-[28px] bg-black rounded-full flex items-center justify-between px-2.5 shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900/80 border border-slate-800 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-blue-950/60" />
                </div>
                <div className="w-2 h-2 rounded-full bg-slate-950" />
              </div>
            ) : (
              <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-3.5 h-3.5 bg-black rounded-full" />
            )}

            {/* System Status Icons */}
            <div className="flex items-center gap-1.5 text-slate-800">
              <Signal className="w-3.5 h-3.5 stroke-[2.5]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.5]" />
              <Battery className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>

          {/* Screen Scrollable Viewport */}
          <div className="flex-1 w-full h-full overflow-hidden flex flex-col relative">
            {children}
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="relative z-50 w-full h-6 flex items-center justify-center pointer-events-none bg-transparent">
            <div className="w-32 h-1 bg-slate-900/70 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
