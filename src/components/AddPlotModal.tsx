import React, { useState } from 'react';
import { X, Plus, Image, MapPin, DollarSign, Check, ShieldCheck } from 'lucide-react';
import { LandPlot, LandCategory } from '../types';

interface AddPlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPlot: (plot: LandPlot) => void;
}

export const AddPlotModal: React.FC<AddPlotModalProps> = ({ isOpen, onClose, onAddPlot }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<LandCategory>('Residential');
  const [location, setLocation] = useState('');
  const [priceKsh, setPriceKsh] = useState('');
  const [sizeAcres, setSizeAcres] = useState('0.125');
  const [zoning, setZoning] = useState('Controlled Residential');
  const [monthlyInstallment, setMonthlyInstallment] = useState('');
  const [depositRequired, setDepositRequired] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !priceKsh) return;

    const numericPrice = parseFloat(priceKsh.replace(/[^0-9.]/g, '')) || 1500000;
    const acres = parseFloat(sizeAcres) || 0.125;
    
    const newPlot: LandPlot = {
      id: `land-${Date.now()}`,
      lotNumber: `TGL-${Math.floor(100 + Math.random() * 900)}`,
      title,
      category,
      location,
      price: numericPrice,
      priceFormatted: `KSh ${numericPrice.toLocaleString()}`,
      sizeAcres: acres,
      pricePerAcre: `KSh ${Math.round(numericPrice / acres).toLocaleString()} / Acre`,
      zoning,
      terrain: 'Gently Sloped / Flat Red Soil',
      roadAccess: 'Tarmac & All-Weather Feeder Road',
      status: 'Available',
      utilities: ['Electricity On-Site', 'Borehole Water', 'All-Weather Road'],
      description: `${title} located in prime ${location}. Ready title deeds, verified legal documents, and flexible installment plans.`,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80',
      coordinates: { x: Math.floor(20 + Math.random() * 60), y: Math.floor(20 + Math.random() * 60) },
      tikTokVideoUrl: 'https://www.tiktok.com/@tgl_realestate',
      tikTokViews: '10.5K',
      monthlyInstallment: monthlyInstallment ? `KSh ${monthlyInstallment}/mo` : 'KSh 35,000/mo (12 Months)',
      depositRequired: depositRequired ? `KSh ${depositRequired}` : 'KSh 150,000',
      siteVisitDays: 'Wednesday & Saturday (Complimentary Transport)',
    };

    onAddPlot(newPlot);
    onClose();
    
    // Reset form
    setTitle('');
    setLocation('');
    setPriceKsh('');
    setImageUrl('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0f0f0f] border border-white/20 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-all cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div>
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
            <Plus size={14} /> Add New Listing
          </span>
          <h3 className="text-2xl font-bold text-white mt-1 font-['Plus_Jakarta_Sans']">
            Add Land or Property Listing
          </h3>
          <p className="text-xs text-neutral-400 mt-1">
            Fill in the details below to add a new land plot or property item to the live showcase.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">
              Listing Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ruiru Eastern Bypass Prime 50x100"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as LandCategory)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Agricultural">Agricultural</option>
                <option value="Waterfront">Waterfront</option>
                <option value="Ranch">Ranch</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Size (Acres / Fraction)
              </label>
              <input
                type="text"
                placeholder="e.g. 0.125 (50x100)"
                value={sizeAcres}
                onChange={(e) => setSizeAcres(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">
              Location / Area *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Kamakis, Ruiru, Kiambu County"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Price (KSh) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 2500000"
                value={priceKsh}
                onChange={(e) => setPriceKsh(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Deposit Required (KSh)
              </label>
              <input
                type="text"
                placeholder="e.g. 250,000"
                value={depositRequired}
                onChange={(e) => setDepositRequired(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Monthly Installment
              </label>
              <input
                type="text"
                placeholder="e.g. 45,000"
                value={monthlyInstallment}
                onChange={(e) => setMonthlyInstallment(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Zoning Type
              </label>
              <input
                type="text"
                placeholder="e.g. Controlled Residential"
                value={zoning}
                onChange={(e) => setZoning(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">
              Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs py-3 rounded-full transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              <Plus size={16} />
              Add Listing to Live Showcase
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
