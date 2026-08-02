import React from 'react';
import { Navbar } from './Navbar';
import { NavItem } from '../types';

interface CenteredHeroCardProps {
  onGetStartedClick: () => void;
  onAvatarClick?: () => void;
}

const navItems: NavItem[] = [
  { label: 'Rental Management', href: '#rental-management' },
  { label: 'Land Sales', href: '#land-sales' },
  { label: 'Property Sales', href: '#property' },
  { label: 'TikTok Tours', href: '#tiktok-showcase' },
];

export const CenteredHeroCard: React.FC<CenteredHeroCardProps> = ({
  onGetStartedClick,
  onAvatarClick
}) => {
  return (
    <div className="w-full bg-[#050505] border border-white/20 rounded-[24px] md:rounded-[32px] p-5 sm:p-7 md:p-10 min-h-[560px] md:min-h-[640px] flex flex-col justify-between relative overflow-hidden shadow-2xl transition-all duration-300 group">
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

      {/* Main Hero Content - Centered */}
      <div className="my-auto py-12 md:py-16 flex flex-col items-center text-center max-w-3xl mx-auto z-10">
        
        {/* Social Proof / Clients Badge */}
        <div 
          onClick={onAvatarClick}
          className="flex flex-col items-center mb-6 cursor-pointer group/avatar"
        >
          <span className="text-white text-base md:text-lg font-bold tracking-tight drop-shadow-md">
            1000+
          </span>
          <span className="text-neutral-200 text-xs md:text-sm font-medium mt-0.5 mb-2.5 drop-shadow-sm">
            Happy Clients
          </span>

          {/* Overlapping User Avatars */}
          <div className="flex items-center -space-x-2.5 transition-transform duration-300 group-hover/avatar:scale-105">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-black bg-neutral-800 overflow-hidden flex items-center justify-center text-white ring-1 ring-white/30 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                alt="Client avatar 1" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-black bg-neutral-800 overflow-hidden flex items-center justify-center text-white ring-1 ring-white/30 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" 
                alt="Client avatar 2" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-black bg-neutral-800 overflow-hidden flex items-center justify-center text-white ring-1 ring-white/30 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" 
                alt="Client avatar 3" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-white tracking-tight leading-[1.08] max-w-2xl font-['Plus_Jakarta_Sans'] drop-shadow-lg">
          Elevate Your <br />
          Living Experience
        </h1>

        {/* Paragraph Description */}
        <p className="text-neutral-100 text-xs sm:text-sm md:text-base font-normal max-w-md mx-auto leading-relaxed mt-4 sm:mt-5 drop-shadow-md bg-black/20 backdrop-blur-[2px] px-4 py-2 rounded-2xl border border-white/10">
          Expert guidance, local insight, and a personalized approach to finding the perfect place to live.
        </p>

        {/* CTA Button */}
        <button
          onClick={onGetStartedClick}
          className="mt-7 sm:mt-8 bg-white text-black text-sm md:text-base font-semibold px-7 sm:px-8 py-3 rounded-full hover:bg-neutral-200 active:scale-95 transition-all duration-200 cursor-pointer shadow-xl hover:shadow-white/20"
        >
          Get Started
        </button>
      </div>

      {/* Bottom Spacer for balance */}
      <div className="h-2 z-10" />
    </div>
  );
};
