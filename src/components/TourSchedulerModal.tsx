import React, { useState } from 'react';
import { X, Calendar, Video, UserCheck, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react';
import { saveConsultation, buildWhatsAppLink } from '../utils/consultationStore';

interface TourSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProperty?: string;
}

export const TourSchedulerModal: React.FC<TourSchedulerModalProps> = ({
  isOpen,
  onClose,
  preselectedProperty,
}) => {
  const [tourType, setTourType] = useState<'in-person' | 'virtual'>('in-person');
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 2:00 PM');
  const [confirmed, setConfirmed] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  if (!isOpen) return null;

  const dates = [
    'Today, 4:30 PM',
    'Tomorrow, 10:00 AM',
    'Tomorrow, 2:00 PM',
    'Saturday, 11:30 AM',
    'Sunday, 1:00 PM',
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    saveConsultation({
      type: 'Site Visit Tour',
      name,
      phone,
      locationOrProperty: preselectedProperty || 'General Property Inquiry',
      budgetOrDate: selectedDate,
      format: tourType === 'in-person' ? 'In-Person Tour' : '3D Virtual Tour',
    });

    const waLink = buildWhatsAppLink({
      type: 'Site Visit Tour',
      name,
      phone,
      locationOrProperty: preselectedProperty || 'General Site Visit',
      budgetOrDate: `${selectedDate} (${tourType === 'in-person' ? 'In-Person' : 'Virtual'})`,
    });
    setWhatsappUrl(waLink);
    setConfirmed(true);
  };

  const resetModal = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0c0c0c] border border-white/20 rounded-3xl p-6 md:p-8 w-full max-w-lg relative shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        {!confirmed ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-neutral-900 border border-white/10 px-3 py-1 rounded-full">
                Instant Scheduling
              </span>
              <h3 className="text-2xl font-bold text-white mt-3 font-['Plus_Jakarta_Sans']">
                Schedule Your Tour
              </h3>
              {preselectedProperty && (
                <p className="text-xs text-neutral-300 font-medium mt-1 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg inline-block">
                  Property: {preselectedProperty}
                </p>
              )}
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              {/* Tour Type Selector */}
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-2">Tour Format</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTourType('in-person')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                      tourType === 'in-person'
                        ? 'bg-white text-black border-white font-semibold'
                        : 'bg-neutral-900 text-neutral-300 border-white/15 hover:border-white/40'
                    }`}
                  >
                    <UserCheck size={16} />
                    In-Person Tour
                  </button>

                  <button
                    type="button"
                    onClick={() => setTourType('virtual')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                      tourType === 'virtual'
                        ? 'bg-white text-black border-white font-semibold'
                        : 'bg-neutral-900 text-neutral-300 border-white/15 hover:border-white/40'
                    }`}
                  >
                    <Video size={16} />
                    3D Virtual Tour
                  </button>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-2">Select Date & Time</label>
                <div className="space-y-2">
                  {dates.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedDate(time)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                        selectedDate === time
                          ? 'bg-neutral-800 border-white text-white font-semibold'
                          : 'bg-neutral-900/60 border-white/10 text-neutral-300 hover:border-white/30'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Calendar size={14} className="text-neutral-400" />
                        {time}
                      </span>
                      {selectedDate === time && (
                        <span className="text-[11px] bg-white text-black px-2 py-0.5 rounded-full font-bold">
                          Selected
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/15 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="0723 998 043"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/15 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-white text-black text-sm font-semibold py-3 px-6 rounded-full hover:bg-neutral-200 transition-all cursor-pointer shadow-lg"
                >
                  Confirm Instant Booking
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400 mb-2">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-white font-['Plus_Jakarta_Sans']">
              Tour Booking Recorded!
            </h3>
            <p className="text-neutral-300 text-sm max-w-sm mx-auto">
              Your <span className="text-white font-semibold">{tourType === 'in-person' ? 'In-Person' : 'Virtual'} Tour</span> has been registered for <span className="text-white font-semibold">{selectedDate}</span> under <span className="text-white font-medium">{name}</span>.
            </p>

            <div className="pt-2 space-y-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold py-3 px-6 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
              >
                <MessageSquare size={18} />
                <span>Send Booking Details to TGL WhatsApp</span>
                <ExternalLink size={14} />
              </a>
              <p className="text-[11px] text-neutral-400">
                Click to send your booking pre-filled directly to +254 723 998 043 for instant confirmation.
              </p>
            </div>

            <button
              onClick={resetModal}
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
