import React from 'react';
import { Navbar } from './Navbar';
import { NavItem } from '../types';

interface SplitHeroCardProps {
  onGetStartedClick: () => void;
  onHotListingsClick: () => void;
  onTourScheduleClick: () => void;
}

const navItems: NavItem[] = [
  { label: 'Rental Management', href: '#rental-management' },
  { label: 'Land Sales', href: '#land-sales' },
  { label: 'Property Sales', href: '#property' },
  { label: 'TikTok Tours', href: '#tiktok-showcase' },
];

export const SplitHeroCard: React.FC<SplitHeroCardProps> = ({
  onGetStartedClick,
  onHotListingsClick,
  onTourScheduleClick,
}) => {
  return (
    <div className="w-full bg-[#050505] border border-white/20 rounded-[24px] md:rounded-[32px] p-5 sm:p-7 md:p-10 min-h-[580px] md:min-h-[660px] flex flex-col justify-between relative overflow-hidden shadow-2xl transition-all duration-300 group">
      {/* Background Video Layer */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        src="https://res.cloudinary.com/pcfrilhm/video/upload/v1785678620/Untitled_design_tbgrpz.mp4"
      />

      {/* Subtle Readability Vignette Overlay - light so video is clearly visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/50 pointer-events-none z-0" />

      {/* Navigation Header */}
      <Navbar items={navItems} onGetStartedClick={onGetStartedClick} />

      {/* Bottom Content Container */}
      <div className="mt-auto pt-24 sm:pt-32 md:pt-40 flex flex-col md:flex-row md:items-end md:justify-between gap-8 sm:gap-10 z-10">
        
        {/* Left Side Content */}
        <div className="flex-1 max-w-xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-white tracking-tight leading-[1.08] font-['Plus_Jakarta_Sans'] drop-shadow-lg">
            Your Perfect <br />
            Home Awaits
          </h1>

          <p className="text-neutral-100 text-xs sm:text-sm md:text-base font-normal max-w-md leading-relaxed mt-4 sm:mt-5 drop-shadow-md bg-black/20 backdrop-blur-[2px] px-4 py-2.5 rounded-2xl border border-white/10">
            Professional rental management services, prime land sales with ready title deeds, and luxury property sales across Kenya.
          </p>

          <div className="mt-6 sm:mt-8">
            <button
              onClick={onGetStartedClick}
              className="bg-white text-black text-sm md:text-base font-semibold px-7 sm:px-8 py-3 rounded-full hover:bg-neutral-200 active:scale-95 transition-all duration-200 cursor-pointer shadow-xl hover:shadow-white/20"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Right Side Action Pill Buttons */}
        <div className="flex flex-col sm:flex-row md:flex-col gap-3.5 min-w-[260px] sm:min-w-[280px]">
          <button
            onClick={onHotListingsClick}
            className="w-full border border-white/40 hover:border-white bg-black/40 hover:bg-white text-white hover:text-black text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-all duration-200 active:scale-95 cursor-pointer text-center backdrop-blur-md shadow-lg"
          >
            Hot Listings in Your Area
          </button>

          <button
            onClick={onTourScheduleClick}
            className="w-full border border-white/40 hover:border-white bg-black/40 hover:bg-white text-white hover:text-black text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-all duration-200 active:scale-95 cursor-pointer text-center backdrop-blur-md shadow-lg"
          >
            Instant Tour Scheduling
          </button>
        </div>

      </div>
    </div>
  );
};
