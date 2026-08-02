import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';
import { saveConsultation, buildWhatsAppLink } from '../utils/consultationStore';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: 'Nairobi & Environs',
    propertyType: 'Single Family Home',
    budget: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveConsultation({
      type: 'Portfolio Inquiry',
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      locationOrProperty: `${formData.location} (${formData.propertyType})`,
      budgetOrDate: formData.budget,
    });

    const waLink = buildWhatsAppLink({
      type: 'Portfolio Inquiry',
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      locationOrProperty: `${formData.location} (${formData.propertyType})`,
      budgetOrDate: formData.budget,
    });
    setWhatsappUrl(waLink);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0c0c0c] border border-white/20 rounded-3xl p-6 md:p-8 w-full max-w-lg relative shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-neutral-900 border border-white/10 px-3 py-1 rounded-full">
                tglrealestate match
              </span>
              <h3 className="text-2xl font-bold text-white mt-3 font-['Plus_Jakarta_Sans']">
                Find Your Ideal Home
              </h3>
              <p className="text-neutral-400 text-sm mt-1">
                Tell us your preferences and our senior agents will curate custom listings for you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-900/90 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white transition-all placeholder:text-neutral-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="0723 998 043"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-neutral-900/90 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white transition-all placeholder:text-neutral-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-neutral-900/90 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white transition-all placeholder:text-neutral-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Preferred Area</label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-neutral-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option value="Nairobi & Environs">Nairobi & Environs</option>
                    <option value="Karen & Runda Suburbs">Karen & Runda Suburbs</option>
                    <option value="Malindi & Diani Coastal">Malindi & Diani Coastal</option>
                    <option value="Naivasha & Nakuru Belt">Naivasha & Nakuru Belt</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Budget Amount / Range</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. KSh 3.5M or 5,000,000"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-neutral-900/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white transition-all placeholder:text-neutral-500"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-white text-black text-sm font-semibold py-3 px-6 rounded-full hover:bg-neutral-200 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                >
                  Request Private Portfolio
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 px-2 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400 mb-2">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
              Consultation Recorded!
            </h3>
            <p className="text-neutral-300 text-sm max-w-sm mx-auto">
              Thank you, <span className="text-white font-semibold">{formData.name}</span>. Your preferences for <span className="text-white font-medium">{formData.budget}</span> in <span className="text-white font-medium">{formData.location}</span> have been saved in our system.
            </p>

            <div className="pt-2 space-y-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold py-3 px-6 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
              >
                <MessageSquare size={18} />
                <span>Send Request via WhatsApp to Agent</span>
                <ExternalLink size={14} />
              </a>
              <p className="text-[11px] text-neutral-400">
                Clicking above opens WhatsApp with your pre-filled inquiry for immediate response.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="mt-2 text-xs text-neutral-400 hover:text-white underline transition-all cursor-pointer"
            >
              Close & Return to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
