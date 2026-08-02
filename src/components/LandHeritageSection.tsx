import React from 'react';
import { ShieldCheck, FileText, Compass, Award, Building2, PhoneCall } from 'lucide-react';

interface LandHeritageSectionProps {
  onBookConsultation: () => void;
}

export const LandHeritageSection: React.FC<LandHeritageSectionProps> = ({ onBookConsultation }) => {
  return (
    <section className="w-full py-16 sm:py-20 border-t border-white/10 bg-[#040404] text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1.5 rounded-full inline-block">
              Classic Heritage & Trust
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans'] leading-[1.15]">
              Uncompromising Standards in Land Ownership
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              Every parcel managed by <span className="text-white font-bold">TGL Real Estate</span> undergoes rigorous due diligence, legal boundary surveys, and environmental soil testing before presentation.
            </p>

            {/* Core Guarantees Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              <div className="bg-neutral-900/80 border border-white/10 p-4 rounded-2xl space-y-2">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <ShieldCheck size={20} className="text-emerald-400" />
                </div>
                <h4 className="text-sm font-bold text-white">100% Clean Title Guarantee</h4>
                <p className="text-neutral-400 text-xs">Freehold land deeds with zero encumbrances or lien liabilities.</p>
              </div>

              <div className="bg-neutral-900/80 border border-white/10 p-4 rounded-2xl space-y-2">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <FileText size={20} className="text-amber-400" />
                </div>
                <h4 className="text-sm font-bold text-white">Boundary & Soil Reports</h4>
                <p className="text-neutral-400 text-xs">Certified civil engineering reports and topographic maps ready for build.</p>
              </div>

              <div className="bg-neutral-900/80 border border-white/10 p-4 rounded-2xl space-y-2">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <Compass size={20} className="text-blue-400" />
                </div>
                <h4 className="text-sm font-bold text-white">Zoning & Utility Clearance</h4>
                <p className="text-neutral-400 text-xs">Pre-approved residential and commercial zoning permits.</p>
              </div>

              <div className="bg-neutral-900/80 border border-white/10 p-4 rounded-2xl space-y-2">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <Award size={20} className="text-purple-400" />
                </div>
                <h4 className="text-sm font-bold text-white">Flexible Land Financing</h4>
                <p className="text-neutral-400 text-xs">Direct institutional land loan partnerships with low deposit options.</p>
              </div>

            </div>

            <div className="pt-4">
              <button
                onClick={onBookConsultation}
                className="bg-white text-black text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-neutral-200 transition-all cursor-pointer shadow-xl flex items-center gap-2"
              >
                <PhoneCall size={16} />
                Speak with a Land Acquisition Specialist
              </button>
            </div>
          </div>

          {/* Right Image Feature Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&auto=format&fit=crop&q=80"
                alt="Estate Land Panorama"
                className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/80 backdrop-blur-md rounded-2xl border border-white/15 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-400 uppercase">Portfolio Highlight</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">Verified Parcel</span>
                </div>
                <h3 className="text-lg font-bold text-white font-['Plus_Jakarta_Sans']">
                  Naivasha Great Rift Valley Reserve
                </h3>
                <p className="text-xs text-neutral-300">
                  12.5 Acres of prime eco-tourism and luxury country residential land sold directly through TGL Real Estate advisory.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
