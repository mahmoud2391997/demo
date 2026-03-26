import React from 'react';

const CardGraphic = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative w-full aspect-[4/3] flex items-center justify-center ${className}`}>
      {/* Background Glow */}
      <div className="absolute inset-0 bg-brand-light/20 blur-[100px] rounded-full" />
      
      {/* Geometric Overlays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-light/30 to-transparent" />
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-light/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-brand-light/10 rounded-full rotate-45" />
      </div>

      {/* Trading Cards */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Card 1 */}
        <div className="absolute w-48 h-64 bg-zinc-900 border border-white/20 rounded-xl shadow-2xl -rotate-12 -translate-x-12 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-light/20 to-transparent opacity-50" />
          <img 
            src="https://picsum.photos/seed/card1/300/400" 
            alt="Trading Card 1" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-[0.5px] border-brand-light/40 rounded-xl" />
          {/* Holographic accent */}
          <div className="absolute -inset-full bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-45 translate-x-1/2" />
        </div>

        {/* Card 2 - Center */}
        <div className="absolute w-52 h-72 bg-zinc-900 border border-brand-light/50 rounded-xl shadow-[0_0_50px_rgba(0,194,255,0.3)] z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-light/30 to-transparent" />
          <img 
            src="https://picsum.photos/seed/card2/300/400" 
            alt="Trading Card 2" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-2 border-brand-light/20 rounded-xl" />
          {/* Holographic accent */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-light to-transparent" />
        </div>

        {/* Card 3 */}
        <div className="absolute w-48 h-64 bg-zinc-900 border border-white/20 rounded-xl shadow-2xl rotate-12 translate-x-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-light/20 to-transparent opacity-50" />
          <img 
            src="https://picsum.photos/seed/card3/300/400" 
            alt="Trading Card 3" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-[0.5px] border-brand-light/40 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default CardGraphic;
