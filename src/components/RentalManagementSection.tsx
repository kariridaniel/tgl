import React, { useState } from 'react';
import { Building2, ShieldCheck, Key, PhoneCall, CheckCircle2, DollarSign, Users, Wrench, ArrowRight, Sparkles } from 'lucide-react';

interface RentalManagementSectionProps {
  onContactClick: (service: string) => void;
}

export const RentalManagementSection: React.FC<RentalManagementSectionProps> = ({ onContactClick }) => {
  const [activeTab, setActiveTab] = useState<'landlords' | 'tenants' | 'investors'>('landlords');

  return (
    <section id="rental-management" className="w-full py-16 sm:py-20 border-t border-white/10 bg-[#060606] text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold uppercase tracking-widest text-emerald-400">
            <Building2 size={14} />
            Full-Service Real Estate Solutions
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans']">
            Rental Management, Property & Land Sales
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            <span className="text-white font-semibold">TGL Real Estate</span> is your trusted partner for high-yield property management, premium home sales, and verified freehold land parcels.
          </p>

          {/* Quick Direct Phone Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:0723998043"
              className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full text-xs font-bold text-white transition-all flex items-center gap-2"
            >
              <PhoneCall size={14} className="text-emerald-400" />
              Call 0723 998 043
            </a>
            <a
              href="tel:0716231513"
              className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full text-xs font-bold text-white transition-all flex items-center gap-2"
            >
              <PhoneCall size={14} className="text-emerald-400" />
              Call 0716 231 513
            </a>
          </div>
        </div>

        {/* 3 Main Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Pillar 1: Rental Management Services */}
          <div className="bg-[#0b0b0b] border border-emerald-500/30 rounded-3xl p-6 sm:p-7 space-y-5 hover:border-emerald-500/60 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
              <Key size={24} />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Core Service</span>
              <h3 className="text-xl font-bold text-white mt-0.5 font-['Plus_Jakarta_Sans']">
                Rental Management
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Hassle-free landlord property management. We handle tenant vetting, 100% on-time rent disbursement, facility maintenance, and lease enforcement.
              </p>
            </div>

            <ul className="space-y-2 text-xs text-neutral-300 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                <span>Rigorous Tenant Screening & Vetting</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                <span>Automated M-Pesa & Bank Rent Collection</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                <span>24/7 Repairs & Facility Maintenance</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                <span>Monthly Transparent Accounting Reports</span>
              </li>
            </ul>

            <button
              onClick={() => onContactClick("Rental Management Services")}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-xs py-3 rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              List Your Property With Us
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Pillar 2: Property Sales */}
          <div id="property" className="bg-[#0b0b0b] border border-white/15 rounded-3xl p-6 sm:p-7 space-y-5 hover:border-white/30 transition-all shadow-xl relative overflow-hidden group scroll-mt-24">
            <div className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center border border-white/20">
              <Building2 size={24} />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Turnkey Living</span>
              <h3 className="text-xl font-bold text-white mt-0.5 font-['Plus_Jakarta_Sans']">
                Property Sales
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Buy luxury suburban homes, modern urban apartments, coastal holiday villas, and commercial real estate properties across prime growth corridors.
              </p>
            </div>

            <ul className="space-y-2 text-xs text-neutral-300 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-white shrink-0" />
                <span>Suburban Gated Estates & Modern Villas</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-white shrink-0" />
                <span>High-ROI Apartment Developments</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-white shrink-0" />
                <span>Commercial Retail & Office Buildings</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-white shrink-0" />
                <span>Mortgage & Flexible Buyer Financing</span>
              </li>
            </ul>

            <button
              onClick={() => onContactClick("Property Sales")}
              className="w-full bg-white text-black hover:bg-neutral-200 font-semibold text-xs py-3 rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              Inquire Property Sales
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Pillar 3: Land Sales */}
          <div className="bg-[#0b0b0b] border border-amber-500/30 rounded-3xl p-6 sm:p-7 space-y-5 hover:border-amber-500/60 transition-all shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
              <ShieldCheck size={24} />
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Freehold Titles</span>
              <h3 className="text-xl font-bold text-white mt-0.5 font-['Plus_Jakarta_Sans']">
                Prime Land Sales
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Invest in verified 50x100 plots, agricultural acres, waterfront parcels, and commercial land backed by ready legal title deeds.
              </p>
            </div>

            <ul className="space-y-2 text-xs text-neutral-300 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-amber-400 shrink-0" />
                <span>Kangundo Rd, Juja, Konza, Matuu, Malindi</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-amber-400 shrink-0" />
                <span>100% Legal Due Diligence & Ready Titles</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-amber-400 shrink-0" />
                <span>Complimentary Saturday Bus Site Visits</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-amber-400 shrink-0" />
                <span>Flexible Installment Plans (up to 12-24 mos)</span>
              </li>
            </ul>

            <button
              onClick={() => onContactClick("Land Sales")}
              className="w-full bg-amber-400 hover:bg-amber-500 text-black font-semibold text-xs py-3 rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              Explore Land Plots
              <ArrowRight size={14} />
            </button>
          </div>

        </div>

        {/* Detailed Landlord & Tenant Feature Banner */}
        <div className="bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full inline-block">
                For Landlords & Property Owners
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Plus_Jakarta_Sans']">
                Maximize Rental Yields & Zero Rent Arrears
              </h3>
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                Owning rental property shouldn't mean endless phone calls, tenant disputes, or late payments. TGL Real Estate manages your building with professionalism, ensuring high tenant retention and predictable cash flow.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-black/60 border border-white/10 p-3 rounded-xl text-center">
                  <span className="text-xl font-bold text-emerald-400 block">98%+</span>
                  <span className="text-[10px] text-neutral-400 uppercase">Average Occupancy</span>
                </div>
                <div className="bg-black/60 border border-white/10 p-3 rounded-xl text-center">
                  <span className="text-xl font-bold text-emerald-400 block">5th of Mo.</span>
                  <span className="text-[10px] text-neutral-400 uppercase">Guaranteed Rent Payout</span>
                </div>
                <div className="bg-black/60 border border-white/10 p-3 rounded-xl text-center col-span-2 sm:col-span-1">
                  <span className="text-xl font-bold text-emerald-400 block">Zero</span>
                  <span className="text-[10px] text-neutral-400 uppercase">Arrears Liability</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-neutral-900 border border-white/10 p-6 rounded-2xl space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                Direct Contact & Consultations
              </h4>
              <p className="text-xs text-neutral-400">
                Speak directly to our senior property managers and land acquisition officers:
              </p>

              <div className="space-y-2.5">
                <a
                  href="tel:0723998043"
                  className="flex items-center justify-between bg-black/80 hover:bg-neutral-800 border border-white/15 p-3 rounded-xl text-xs font-bold text-white transition-all"
                >
                  <span className="flex items-center gap-2">
                    <PhoneCall size={16} className="text-emerald-400" />
                    Primary Office Line
                  </span>
                  <span className="font-mono text-emerald-400">0723 998 043</span>
                </a>

                <a
                  href="tel:0716231513"
                  className="flex items-center justify-between bg-black/80 hover:bg-neutral-800 border border-white/15 p-3 rounded-xl text-xs font-bold text-white transition-all"
                >
                  <span className="flex items-center gap-2">
                    <PhoneCall size={16} className="text-emerald-400" />
                    Secondary Hotline
                  </span>
                  <span className="font-mono text-emerald-400">0716 231 513</span>
                </a>
              </div>

              <button
                onClick={() => onContactClick("Rental Management Consultation")}
                className="w-full bg-white text-black font-semibold text-xs py-3 rounded-full hover:bg-neutral-200 transition-all cursor-pointer shadow-md text-center"
              >
                Request Free Rental Assessment
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
