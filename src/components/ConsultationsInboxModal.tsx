import React, { useState, useEffect } from 'react';
import { X, Inbox, Phone, MessageSquare, CheckCircle, Trash2, Mail, Calendar, User, MapPin, ExternalLink, RefreshCw } from 'lucide-react';
import { ConsultationItem, getStoredConsultations, markConsultationStatus, clearAllConsultations } from '../utils/consultationStore';

interface ConsultationsInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationsInboxModal: React.FC<ConsultationsInboxModalProps> = ({ isOpen, onClose }) => {
  const [consultations, setConsultations] = useState<ConsultationItem[]>([]);
  const [filter, setFilter] = useState<'All' | 'New' | 'Contacted'>('All');

  useEffect(() => {
    if (isOpen) {
      setConsultations(getStoredConsultations());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleRefresh = () => {
    setConsultations(getStoredConsultations());
  };

  const handleStatusChange = (id: string, newStatus: 'New' | 'Contacted' | 'Archived') => {
    const updated = markConsultationStatus(id, newStatus);
    setConsultations(updated);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all consultation records?')) {
      clearAllConsultations();
      setConsultations([]);
    }
  };

  const filteredItems = consultations.filter((item) => {
    if (filter === 'New') return item.status === 'New';
    if (filter === 'Contacted') return item.status === 'Contacted';
    return item.status !== 'Archived';
  });

  const newCount = consultations.filter((c) => c.status === 'New').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0b0b0b] border border-white/20 rounded-3xl p-5 sm:p-7 w-full max-w-3xl max-h-[90vh] flex flex-col relative shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Inbox size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans']">
                  Consultation Requests Inbox
                </h3>
                {newCount > 0 && (
                  <span className="bg-emerald-500 text-black font-extrabold text-[11px] px-2 py-0.5 rounded-full">
                    {newCount} NEW
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-400">
                All client inquiries, site visit requests, and portfolio matching requests.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className="p-2 text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer"
              title="Refresh Inbox"
            >
              <RefreshCw size={16} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-white/10">
          <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-xl border border-white/10">
            {(['All', 'New', 'Contacted'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-white text-black shadow-md'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab}
                {tab === 'New' && newCount > 0 && ` (${newCount})`}
              </button>
            ))}
          </div>

          {consultations.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all cursor-pointer"
            >
              <Trash2 size={13} />
              Clear Inbox
            </button>
          )}
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 text-neutral-500 space-y-2">
              <Inbox size={40} className="mx-auto text-neutral-700" />
              <p className="text-sm font-semibold">No consultation requests found</p>
              <p className="text-xs max-w-sm mx-auto">
                When clients fill out the "Get Started" or "Schedule Tour" forms on your website, their contact details and preferences will be recorded here immediately.
              </p>
            </div>
          ) : (
            filteredItems.map((item) => {
              const clientPhoneClean = item.phone.replace(/[^0-9+]/g, '');
              const waUrl = `https://wa.me/${clientPhoneClean.startsWith('0') ? '254' + clientPhoneClean.slice(1) : clientPhoneClean}?text=${encodeURIComponent(`Hello ${item.name}, thank you for contacting TGL Real Estate regarding your inquiry (${item.type}).`)}`;

              return (
                <div
                  key={item.id}
                  className={`border rounded-2xl p-4 transition-all relative group ${
                    item.status === 'New'
                      ? 'bg-neutral-900/90 border-emerald-500/40 shadow-lg'
                      : 'bg-neutral-950/60 border-white/10 opacity-80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 pb-2 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        item.status === 'New'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-white/10 text-neutral-400'
                      }`}>
                        {item.type}
                      </span>
                      <span className="text-[11px] text-neutral-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {item.createdAt}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.status === 'New' ? (
                        <button
                          onClick={() => handleStatusChange(item.id, 'Contacted')}
                          className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-lg hover:bg-emerald-500 hover:text-black transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle size={13} />
                          Mark Contacted
                        </button>
                      ) : (
                        <span className="text-xs text-neutral-400 font-semibold flex items-center gap-1">
                          <CheckCircle size={13} className="text-emerald-500" />
                          Contacted
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Client Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-neutral-500 font-medium block">Client Name</span>
                      <span className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                        <User size={14} className="text-neutral-400" />
                        {item.name}
                      </span>
                    </div>

                    <div>
                      <span className="text-neutral-500 font-medium block">Phone Number</span>
                      <a
                        href={`tel:${item.phone}`}
                        className="text-sm font-bold text-emerald-400 hover:underline flex items-center gap-1 mt-0.5 font-mono"
                      >
                        <Phone size={14} />
                        {item.phone}
                      </a>
                    </div>

                    {item.email && (
                      <div>
                        <span className="text-neutral-500 font-medium block">Email Address</span>
                        <a
                          href={`mailto:${item.email}`}
                          className="text-xs text-neutral-300 hover:text-white flex items-center gap-1 mt-0.5"
                        >
                          <Mail size={13} />
                          {item.email}
                        </a>
                      </div>
                    )}

                    {item.locationOrProperty && (
                      <div>
                        <span className="text-neutral-500 font-medium block">Area / Property</span>
                        <span className="text-xs text-neutral-200 flex items-center gap-1 mt-0.5 font-medium">
                          <MapPin size={13} className="text-neutral-400" />
                          {item.locationOrProperty}
                        </span>
                      </div>
                    )}

                    {item.budgetOrDate && (
                      <div className="sm:col-span-2 bg-black/40 border border-white/5 rounded-xl p-2.5">
                        <span className="text-neutral-400 text-[11px] font-semibold block">
                          Budget / Preferred Time:
                        </span>
                        <span className="text-xs text-white font-medium">
                          {item.budgetOrDate} {item.format ? `(${item.format})` : ''}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-end gap-2">
                    <a
                      href={`tel:${item.phone}`}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Phone size={14} />
                      Call
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                    >
                      <MessageSquare size={14} />
                      Reply on WhatsApp
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
