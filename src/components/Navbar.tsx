import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

interface NavbarProps {
  items: NavItem[];
  onGetStartedClick: () => void;
  activeItem?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ items, onGetStartedClick, activeItem }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="w-full flex items-center justify-between py-2 px-1 relative z-20">
      {/* Brand Logo */}
      <div onClick={handleLogoClick} className="flex items-center gap-2.5 cursor-pointer group">
        <div className="text-white transition-transform duration-300 group-hover:scale-110">
          <svg 
            width="28" 
            height="28" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
            <path d="M9 21V12h6v9" />
          </svg>
        </div>
        <span className="text-xl md:text-2xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
          TGL Real Estate
        </span>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center space-x-7">
        {items.map((item) => {
          const isActive = activeItem === item.label;
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                isActive 
                  ? 'text-white font-semibold' 
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          );
        })}
        <a
          href="https://www.tiktok.com/@tgl_realestate"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500 hover:text-white transition-all flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
          TikTok @tgl_realestate
        </a>
      </div>

      {/* Get Started Desktop Button */}
      <div className="hidden md:block">
        <button
          onClick={onGetStartedClick}
          className="bg-white text-black text-sm font-semibold px-5 py-2.2 rounded-full hover:bg-neutral-200 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
        >
          Get Started
        </button>
      </div>

      {/* Mobile Hamburger Toggle */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={onGetStartedClick}
          className="bg-white text-black text-xs font-semibold px-3.5 py-1.5 rounded-full hover:bg-neutral-200 transition-all cursor-pointer"
        >
          Get Started
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-white p-1 hover:text-neutral-300 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-3 p-4 bg-neutral-900/95 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col space-y-2 z-50 md:hidden shadow-2xl animate-in fade-in duration-200">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-left text-neutral-200 hover:text-white text-sm font-medium py-2.5 px-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-xs text-neutral-500">→</span>
            </a>
          ))}
          
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <a
              href="https://www.tiktok.com/@tgl_realestate"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              TikTok @tgl_realestate
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
