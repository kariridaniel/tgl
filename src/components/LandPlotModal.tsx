import React, { useState } from 'react';
import { LandPlot } from '../types';
import { X, CheckCircle2, Shield, DollarSign, Calculator, MapPin, Layers, FileCheck, PhoneCall, Compass, Check, Trash2 } from 'lucide-react';

interface LandPlotModalProps {
  plot: LandPlot | null;
  isOpen: boolean;
  onClose: () => void;
  onReservePlot: (plotTitle: string, acreage: number) => void;
  onDeletePlot?: (plotId: string) => void;
  onUpdatePlotStatus?: (plotId: string, newStatus: LandPlot['status']) => void;
  isAdmin?: boolean;
}

export const LandPlotModal: React.FC<LandPlotModalProps> = ({
  plot,
  isOpen,
  onClose,
  onReservePlot,
  onDeletePlot,
  onUpdatePlotStatus,
  isAdmin = false,
}) => {
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [loanTermYears, setLoanTermYears] = useState<number>(15);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [activeTab, setActiveTab] = useState<'overview' | 'calculator' | 'inquire'>('overview');

  if (!isOpen || !plot) return null;

  // Mortgage Calculator Calculation
  const downPaymentAmount = (plot.price * downPaymentPercent) / 100;
  const principal = plot.price - downPaymentAmount;
  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  const monthlyPayment = principal > 0
    ? (principal * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0c0c0c] border border-white/20 rounded-3xl p-5 sm:p-7 w-full max-w-3xl max-h-[90vh] overflow-y-auto relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all cursor-pointer z-10"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pr-10 pb-4 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10">
                {plot.lotNumber}
              </span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                {plot.category} Land
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mt-1.5 font-['Plus_Jakarta_Sans']">
              {plot.title}
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm flex items-center gap-1 mt-0.5">
              <MapPin size={14} className="text-neutral-400" />
              {plot.location}
            </p>
          </div>
          <div className="text-left sm:text-right mt-2 sm:mt-0">
            <span className="text-2xl font-bold text-white block">{plot.priceFormatted}</span>
            <span className="text-xs text-neutral-400 font-mono">{plot.pricePerAcre}</span>
          </div>
        </div>

        {/* Admin Quick Action Controls */}
        {isAdmin && (
          <div className="mt-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                Admin Management:
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-neutral-400">Status:</span>
                <select
                  value={plot.status}
                  onChange={(e) => onUpdatePlotStatus?.(plot.id, e.target.value as LandPlot['status'])}
                  className="bg-neutral-900 border border-white/20 text-xs font-bold text-white px-3 py-1 rounded-xl focus:outline-none cursor-pointer"
                >
                  <option value="Available">Available</option>
                  <option value="Under Contract">Under Contract</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Sold Out">Sold Out</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onDeletePlot?.(plot.id);
              }}
              className="bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <Trash2 size={14} />
              <span>Delete This Project</span>
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 my-4 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-white text-black shadow-md'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Plot Overview & Utilities
          </button>
          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'calculator'
                ? 'bg-white text-black shadow-md'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Calculator size={15} />
            Land Financing Calculator
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/10">
              <img 
                src={plot.imageUrl} 
                alt={plot.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5">
                <FileCheck size={14} className="text-emerald-400" />
                100% Freehold Title Deed Verified
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-neutral-900/90 p-3.5 rounded-2xl border border-white/10">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider block">Acres</span>
                <span className="text-lg font-bold text-white mt-1 block">{plot.sizeAcres} Acres</span>
              </div>
              <div className="bg-neutral-900/90 p-3.5 rounded-2xl border border-white/10">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider block">Zoning</span>
                <span className="text-sm font-bold text-white mt-1 block truncate">{plot.zoning}</span>
              </div>
              <div className="bg-neutral-900/90 p-3.5 rounded-2xl border border-white/10">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider block">Terrain</span>
                <span className="text-sm font-bold text-white mt-1 block truncate">{plot.terrain}</span>
              </div>
              <div className="bg-neutral-900/90 p-3.5 rounded-2xl border border-white/10">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider block">Road Access</span>
                <span className="text-sm font-bold text-white mt-1 block truncate">{plot.roadAccess}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1.5">Description</h4>
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                {plot.description}
              </p>
            </div>

            {/* Utilities Checklist */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2.5">Available Utilities & Infrastructure</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {plot.utilities.map((util) => (
                  <div key={util} className="flex items-center gap-2 bg-neutral-900 p-2.5 rounded-xl border border-white/10 text-xs text-white">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>{util}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onReservePlot(plot.title, plot.sizeAcres);
                }}
                className="flex-1 bg-white text-black text-xs sm:text-sm font-semibold py-3 px-6 rounded-full hover:bg-neutral-200 transition-all cursor-pointer text-center shadow-lg"
              >
                Inquire & Book Site Visit
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: FINANCING CALCULATOR */}
        {activeTab === 'calculator' && (
          <div className="space-y-6">
            <div className="bg-neutral-900/90 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-5">
              <h4 className="text-lg font-bold text-white font-['Plus_Jakarta_Sans']">
                Land Loan Estimator
              </h4>

              {/* Sliders */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-300 mb-1.5">
                    <span>Down Payment ({downPaymentPercent}%)</span>
                    <span className="text-white">KSh {downPaymentAmount.toLocaleString('en-KE', { maximumFractionDigits: 0 })}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    step="5"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-300 mb-1.5">
                    <span>Loan Duration ({loanTermYears} Years)</span>
                    <span className="text-white">{loanTermYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="5"
                    value={loanTermYears}
                    onChange={(e) => setLoanTermYears(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-300 mb-1.5">
                    <span>Annual Interest Rate ({interestRate}%)</span>
                    <span className="text-white">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="4.0"
                    max="10.0"
                    step="0.25"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>
              </div>

              {/* Calculated Results Box */}
              <div className="bg-black/80 border border-white/15 p-5 rounded-2xl text-center space-y-1">
                <span className="text-xs uppercase tracking-wider text-neutral-400 block font-semibold">
                  Estimated Monthly Payment
                </span>
                <span className="text-3xl sm:text-4xl font-extrabold text-white block">
                  KSh {Math.round(monthlyPayment).toLocaleString()}<span className="text-sm font-normal text-neutral-400">/mo</span>
                </span>
                <span className="text-[11px] text-neutral-400 block pt-1">
                  Based on KSh {principal.toLocaleString()} principal loan balance. Legal fee & title transfer excluded.
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onReservePlot(plot.title, plot.sizeAcres);
              }}
              className="w-full bg-white text-black text-xs sm:text-sm font-semibold py-3 px-6 rounded-full hover:bg-neutral-200 transition-all cursor-pointer text-center shadow-lg"
            >
              Apply for Preferred Land Financing
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
