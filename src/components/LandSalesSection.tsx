import React, { useState, useMemo } from 'react';
import { LandPlot, LandCategory } from '../types';
import { InteractiveLandMap } from './InteractiveLandMap';
import { Search, MapPin, Layers, Map, Compass, ShieldCheck, ArrowUpRight, Check, Plus, Trash2 } from 'lucide-react';

interface LandSalesSectionProps {
  plots: LandPlot[];
  onSelectPlotForDetail: (plot: LandPlot) => void;
  onInquireLand: (plotTitle: string, acreage: number) => void;
  onAddNewPlotClick: () => void;
  onDeletePlot?: (plotId: string) => void;
  onUpdatePlotStatus?: (plotId: string, newStatus: LandPlot['status']) => void;
  isAdmin?: boolean;
}

const categories: LandCategory[] = ['All', 'Residential', 'Commercial', 'Agricultural', 'Waterfront', 'Ranch'];

export const LandSalesSection: React.FC<LandSalesSectionProps> = ({
  plots,
  onSelectPlotForDetail,
  onInquireLand,
  onAddNewPlotClick,
  onDeletePlot,
  onUpdatePlotStatus,
  isAdmin = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<LandCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewType, setViewType] = useState<'grid' | 'map'>('grid');
  const [selectedMapPlot, setSelectedMapPlot] = useState<LandPlot | null>(plots[0] || null);

  // Filtered Land Parcels
  const filteredPlots = useMemo(() => {
    return plots.filter((plot) => {
      const matchesCategory = selectedCategory === 'All' || plot.category === selectedCategory;
      const matchesSearch = 
        plot.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plot.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plot.zoning.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plot.lotNumber.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [plots, selectedCategory, searchQuery]);

  return (
    <section id="land-sales" className="w-full py-16 sm:py-20 border-t border-white/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Classic Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-neutral-300">
            <Compass size={14} className="text-amber-400" />
            Land & Estate Sales
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            Invest in Legacy Land & Prime Acreage
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Discover verified freehold land parcels, commercial sites, and private ranches backed by 100% legal title guarantees.
          </p>
        </div>

        {/* Filters and View Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-neutral-900/90 border border-white/10 p-3 sm:p-4 rounded-2xl backdrop-blur-md">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-white text-black shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & View Switcher */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                placeholder="Search acreage, location, zoning..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-all"
              />
            </div>

            {/* Grid vs Map Toggle */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-black/60 border border-white/10 rounded-xl p-1 shrink-0">
                <button
                  onClick={() => setViewType('grid')}
                  className={`p-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    viewType === 'grid' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <Layers size={16} />
                </button>
                <button
                  onClick={() => setViewType('map')}
                  className={`p-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    viewType === 'map' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                  title="Subdivision Map View"
                >
                  <Map size={16} />
                </button>
              </div>

              {isAdmin && (
                <button
                  onClick={onAddNewPlotClick}
                  className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md shrink-0"
                >
                  <Plus size={14} />
                  <span>Add Listing</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* View mode 1: Grid View */}
        {viewType === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlots.map((plot) => (
              <div
                key={plot.id}
                onClick={() => onSelectPlotForDetail(plot)}
                className="group bg-[#0a0a0a] border border-white/15 rounded-3xl overflow-hidden hover:border-white/40 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-xl"
              >
                {/* Image header */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={plot.imageUrl}
                    alt={plot.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/15">
                    {plot.category}
                  </div>

                  {/* Status Badge & Admin Controls */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    {isAdmin ? (
                      <>
                        <select
                          value={plot.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => {
                            e.stopPropagation();
                            onUpdatePlotStatus?.(plot.id, e.target.value as LandPlot['status']);
                          }}
                          className="text-[11px] font-semibold px-2 py-1 rounded-full border border-white/30 bg-black/90 text-white backdrop-blur-md focus:outline-none cursor-pointer"
                        >
                          <option value="Available">Available</option>
                          <option value="Under Contract">Under Contract</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Sold Out">Sold Out</option>
                          <option value="Completed">Completed</option>
                        </select>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeletePlot?.(plot.id);
                          }}
                          className="bg-rose-600/90 hover:bg-rose-600 text-white p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer shadow-md border border-rose-400/40"
                          title="Delete Project Listing"
                        >
                          <Trash2 size={13} />
                        </button>
                      </>
                    ) : (
                      <div className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-md ${
                        plot.status === 'Available' 
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                          : plot.status === 'Sold Out' || plot.status === 'Completed'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}>
                        {plot.status}
                      </div>
                    )}
                  </div>

                  {/* Lot Badge */}
                  <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-neutral-300 text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-white/10">
                    {plot.lotNumber}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-neutral-200 transition-colors font-['Plus_Jakarta_Sans']">
                      {plot.title}
                    </h3>
                    <p className="text-neutral-400 text-xs flex items-center gap-1 mt-1">
                      <MapPin size={13} className="text-neutral-400" />
                      {plot.location}
                    </p>
                  </div>

                  {/* Land Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 text-xs py-3 border-y border-white/10">
                    <div>
                      <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">Acres</span>
                      <span className="font-bold text-white text-sm">{plot.sizeAcres} Acres</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">Price / Acre</span>
                      <span className="font-bold text-white text-sm">{plot.pricePerAcre.split('/')[0]}</span>
                    </div>
                    <div className="col-span-2 pt-1">
                      <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">Zoning Code</span>
                      <span className="font-medium text-neutral-200 text-xs truncate block">{plot.zoning}</span>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-[10px] text-neutral-400 block uppercase">Total Price</span>
                      <span className="text-xl font-bold text-white">{plot.priceFormatted}</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPlotForDetail(plot);
                      }}
                      className="bg-white/10 group-hover:bg-white text-white group-hover:text-black text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-200 flex items-center gap-1 cursor-pointer border border-white/10"
                    >
                      Inspect
                      <ArrowUpRight size={14} />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* View mode 2: Interactive Map View */}
        {viewType === 'map' && (
          <InteractiveLandMap
            plots={filteredPlots}
            selectedPlot={selectedMapPlot}
            onSelectPlot={(p) => setSelectedMapPlot(p)}
            onOpenDetails={(p) => onSelectPlotForDetail(p)}
          />
        )}

      </div>
    </section>
  );
};
