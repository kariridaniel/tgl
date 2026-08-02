import React from 'react';
import { ArrowUp, Mail, MapPin, Phone, Lock, LogOut } from 'lucide-react';

interface FooterProps {
  onGetStartedClick: () => void;
  onAdminLoginClick?: () => void;
  isAdmin?: boolean;
  onLogoutAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onGetStartedClick,
  onAdminLoginClick,
  isAdmin = false,
  onLogoutAdmin,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Top CTA Row */}
        <div className="bg-neutral-950 border border-white/15 rounded-3xl p-8 md:p-12 mb-16 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-xl z-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Ready to Own Your Dream Property or Land?
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-3 font-['Plus_Jakarta_Sans']">
              Let's Find Your Perfect Home or Land Parcel
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm mt-2">
              Connect with senior advisors at tglrealestate for private tours, site inspections, and customized land portfolios.
            </p>
          </div>

          <div className="z-10 shrink-0">
            <button
              onClick={onGetStartedClick}
              className="bg-white text-black text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-neutral-200 active:scale-95 transition-all duration-200 cursor-pointer shadow-xl"
            >
              Get Started Now
            </button>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="text-white">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
                  <path d="M9 21V12h6v9" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
                tglrealestate
              </span>
            </div>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Kenya's leading real estate agency specializing in full-service Rental Management for landlords, turnkey Property Sales, and verified Land Sales with ready title deeds.
            </p>

            <div className="space-y-2 text-xs text-neutral-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-emerald-400" />
                <span>Ruiru Hub & CBD Office, Nairobi Metro</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-emerald-400" />
                <span className="font-medium text-white">0723 998 043 / 0716 231 513</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-emerald-400" />
                <span>sales@tglrealestate.com</span>
              </div>
              <div className="pt-2">
                <a
                  href="https://www.tiktok.com/@tgl_realestate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500 hover:text-white px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  Follow @tgl_realestate on TikTok (148K+)
                </a>
              </div>
            </div>
          </div>

          {/* Core Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Services</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><a href="#rental-management" className="hover:text-white transition-colors">Rental Management</a></li>
              <li><a href="#rental-management" className="hover:text-white transition-colors">Tenant Vetting & Leases</a></li>
              <li><a href="#rental-management" className="hover:text-white transition-colors">Rent Collection & Payouts</a></li>
              <li><a href="#property" className="hover:text-white transition-colors">Property Sales</a></li>
              <li><a href="#land-sales" className="hover:text-white transition-colors">Land Sales</a></li>
            </ul>
          </div>

          {/* Land Sales */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Land Sales</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><a href="#land-sales" className="hover:text-white transition-colors">Residential Acreage</a></li>
              <li><a href="#land-sales" className="hover:text-white transition-colors">Commercial Sites</a></li>
              <li><a href="#land-sales" className="hover:text-white transition-colors">Agricultural Farmland</a></li>
              <li><a href="#land-sales" className="hover:text-white transition-colors">Waterfront Parcels</a></li>
              <li><a href="#land-sales" className="hover:text-white transition-colors">Ranch Estates</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Company</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing & Plans</a></li>
              <li><a href="#locations" className="hover:text-white transition-colors">Prime Locations</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Legal & Title Deeds</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal & Scroll Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-3">
            <p>© {new Date().getFullYear()} TGL Real Estate. All rights reserved. Equal Housing Opportunity.</p>
            {isAdmin ? (
              <button
                onClick={onLogoutAdmin}
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-md"
              >
                <LogOut size={11} />
                <span>Logout Admin</span>
              </button>
            ) : (
              onAdminLoginClick && (
                <button
                  onClick={onAdminLoginClick}
                  className="text-[11px] text-neutral-600 hover:text-neutral-400 transition-colors flex items-center gap-1 cursor-pointer"
                  title="Staff Access"
                >
                  <Lock size={10} />
                  <span>Admin Portal</span>
                </button>
              )
            )}
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors cursor-pointer bg-neutral-900 border border-white/10 px-3 py-1.5 rounded-full"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
};
