import React, { useState } from 'react';
import { X, MapPin, Bed, Bath, Move, Calendar, Heart } from 'lucide-react';
import { Listing } from '../types';

interface HotListingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleTourForListing?: (listingTitle: string) => void;
}

const mockListings: Listing[] = [
  {
    id: '1',
    title: 'The Karen Oak Villa',
    location: 'Karen Suburbs, Nairobi',
    price: 'KSh 48,500,000',
    beds: 4,
    baths: 3.5,
    sqft: '3,450 sqft',
    tag: 'Hot Listing',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Minimalist Glass Villa',
    location: 'Runda Estate, Nairobi',
    price: 'KSh 75,000,000',
    beds: 5,
    baths: 4,
    sqft: '4,800 sqft',
    tag: 'Newly Listed',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Suburban Pine Residence',
    location: 'Ruiru Hub, Kiambu',
    price: 'KSh 18,500,000',
    beds: 3,
    baths: 2.5,
    sqft: '2,850 sqft',
    tag: 'Trending',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    title: 'Contemporary Sunset Estate',
    location: 'Lavington, Nairobi',
    price: 'KSh 39,000,000',
    beds: 4,
    baths: 4,
    sqft: '4,100 sqft',
    tag: 'Price Drop',
    imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&auto=format&fit=crop&q=80',
  },
];

export const HotListingsModal: React.FC<HotListingsModalProps> = ({
  isOpen,
  onClose,
  onScheduleTourForListing,
}) => {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0c0c0c] border border-white/20 rounded-3xl p-5 sm:p-7 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-neutral-900 border border-white/10 px-3 py-1 rounded-full">
              Exclusive Access
            </span>
            <h3 className="text-2xl font-bold text-white mt-2 font-['Plus_Jakarta_Sans']">
              Hot Listings in Your Area
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockListings.map((item) => (
            <div 
              key={item.id}
              className="group bg-neutral-900/80 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10">
                  {item.tag}
                </div>
                <button 
                  onClick={(e) => toggleFavorite(item.id, e)}
                  className={`absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 transition-colors ${
                    favorites[item.id] ? 'text-red-500 fill-red-500' : 'text-white hover:text-red-400'
                  }`}
                >
                  <Heart size={16} fill={favorites[item.id] ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Details */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-white group-hover:text-neutral-200 transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-base font-bold text-white bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
                      {item.price}
                    </span>
                  </div>
                  <div className="flex items-center text-neutral-400 text-xs mt-1.5 gap-1">
                    <MapPin size={13} />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-4 text-xs text-neutral-300 py-2 border-y border-white/5">
                  <span className="flex items-center gap-1.5">
                    <Bed size={14} className="text-neutral-400" />
                    {item.beds} Beds
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bath size={14} className="text-neutral-400" />
                    {item.baths} Baths
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Move size={14} className="text-neutral-400" />
                    {item.sqft}
                  </span>
                </div>

                {/* Tour Button */}
                <button
                  onClick={() => {
                    onClose();
                    if (onScheduleTourForListing) {
                      onScheduleTourForListing(item.title);
                    }
                  }}
                  className="w-full mt-2 bg-white/10 hover:bg-white text-white hover:text-black text-xs sm:text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 border border-white/10"
                >
                  <Calendar size={15} />
                  Book Private Tour
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
