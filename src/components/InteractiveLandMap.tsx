import React, { useState } from 'react';
import { LandPlot } from '../types';
import { MapPin, ArrowRight, ShieldCheck, Maximize2 } from 'lucide-react';

interface InteractiveLandMapProps {
  plots: LandPlot[];
  selectedPlot: LandPlot | null;
  onSelectPlot: (plot: LandPlot) => void;
  onOpenDetails: (plot: LandPlot) => void;
}

export const InteractiveLandMap: React.FC<InteractiveLandMapProps> = ({
  plots,
  selectedPlot,
  onSelectPlot,
  onOpenDetails,
}) => {
  const activePlot = selectedPlot || plots[0];

  return (
    <div className="bg-[#0a0a0a] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden relative">
      {/* Header info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
            Interactive Parcel Map
          </span>
          <h3 className="text-2xl font-bold text-white mt-2 font-['Plus_Jakarta_Sans']">
            Master-Planned Land Subdivision
          </h3>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Click on any land lot pin to inspect acreage, zoning specs, and live availability.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-neutral-300">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-neutral-300">Under Contract</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-500" />
            <span className="text-neutral-300">Reserved</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Map & Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Map Visual Display */}
        <div className="lg:col-span-8 bg-neutral-900 border border-white/10 rounded-2xl relative min-h-[380px] sm:min-h-[440px] overflow-hidden group">
          {/* Topographic Map Background Image */}
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&auto=format&fit=crop&q=80" 
            alt="Topographic Parcel Map" 
            className="w-full h-full object-cover opacity-45 mix-blend-luminosity filter brightness-75 scale-105 group-hover:scale-100 transition-transform duration-700"
          />

          {/* Topo Overlay Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1px, transparent 0)`,
              backgroundSize: '24px 24px'
            }}
          />

          {/* Compass Rose Badge */}
          <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-white/10 rounded-xl p-2.5 text-center text-white text-[11px] font-mono tracking-widest z-10 shadow-lg">
            N 38° 18' 42"
          </div>

          {/* Interactive Plot Pins */}
          {plots.map((plot) => {
            const isSelected = activePlot.id === plot.id;
            let statusColor = 'bg-emerald-500 border-emerald-300 shadow-emerald-500/50';
            if (plot.status === 'Under Contract') statusColor = 'bg-amber-500 border-amber-300 shadow-amber-500/50';
            if (plot.status === 'Reserved') statusColor = 'bg-neutral-500 border-neutral-300 shadow-neutral-500/50';

            return (
              <button
                key={plot.id}
                onClick={() => onSelectPlot(plot)}
                style={{ left: `${plot.coordinates.x}%`, top: `${plot.coordinates.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20 cursor-pointer group/pin ${
                  isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                }`}
              >
                {/* Pin Tooltip Hover */}
                <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-xl bg-black/90 border border-white/20 text-white text-xs whitespace-nowrap shadow-2xl pointer-events-none transition-all duration-200 ${
                  isSelected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 group-hover/pin:opacity-100 group-hover/pin:translate-y-0'
                }`}>
                  <p className="font-bold">{plot.lotNumber} - {plot.sizeAcres} Acres</p>
                  <p className="text-[11px] text-neutral-300">{plot.priceFormatted}</p>
                </div>

                {/* Pin Icon / Marker */}
                <div className="relative">
                  {isSelected && (
                    <span className="absolute -inset-2 rounded-full bg-white/30 animate-ping pointer-events-none" />
                  )}
                  <div className={`w-8 h-8 rounded-full border-2 text-white font-bold text-[11px] flex items-center justify-center shadow-lg transition-transform ${statusColor} ${
                    isSelected ? 'ring-4 ring-white' : ''
                  }`}>
                    <MapPin size={16} fill="currentColor" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Plot Summary Panel */}
        <div className="lg:col-span-4 bg-neutral-900/90 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider bg-white/10 px-2.5 py-1 rounded-md border border-white/10">
                {activePlot.lotNumber}
              </span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                activePlot.status === 'Available' 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : activePlot.status === 'Under Contract'
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  : 'bg-neutral-800 text-neutral-400 border-neutral-700'
              }`}>
                {activePlot.status}
              </span>
            </div>

            <h4 className="text-xl font-bold text-white mt-3 font-['Plus_Jakarta_Sans'] leading-snug">
              {activePlot.title}
            </h4>
            <p className="text-neutral-400 text-xs mt-1 flex items-center gap-1">
              <MapPin size={13} className="text-neutral-400" />
              {activePlot.location}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wide block">Total Price</span>
                <span className="text-lg font-bold text-white mt-0.5 block">{activePlot.priceFormatted}</span>
              </div>
              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wide block">Land Area</span>
                <span className="text-lg font-bold text-white mt-0.5 block">{activePlot.sizeAcres} Acres</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-neutral-300">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-400">Rate / Acre:</span>
                <span className="font-semibold text-white">{activePlot.pricePerAcre}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-400">Zoning Code:</span>
                <span className="font-semibold text-white">{activePlot.zoning}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-neutral-400">Terrain Type:</span>
                <span className="font-semibold text-white">{activePlot.terrain}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onOpenDetails(activePlot)}
              className="w-full bg-white text-black text-xs sm:text-sm font-semibold py-3 px-5 rounded-xl hover:bg-neutral-200 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              <Maximize2 size={16} />
              Inspect Plot Specs & Financing
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
