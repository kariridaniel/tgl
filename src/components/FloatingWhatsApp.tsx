import React, { useState } from 'react';
import { QrCode, X, ExternalLink, Smartphone, Copy, Check } from 'lucide-react';

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phoneNumber = '254723998043',
  defaultMessage = 'Hello TGL Real Estate! I am interested in inquiring about land plots and property listings.',
}) => {
  const [showTooltip, setShowTooltip] = useState(true);
  const [showQrModal, setShowQrModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const encodedMessage = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  const qrCodeApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(whatsappUrl)}&color=0b0b0b&bgcolor=ffffff&margin=1`;

  const handleCopyNumber = () => {
    navigator.clipboard.writeText('+254723998043');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5">
        {/* Main Floating WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact TGL Real Estate on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer border-2 border-white/20"
        >
          {/* Pulse effect ring */}
          <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
          
          {/* WhatsApp Icon */}
          <svg
            className="w-7 h-7 fill-current relative z-10"
            viewBox="0 0 24 24"
          >
            <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.12.553 4.187 1.602 6.006L.065 24l6.136-1.61A11.967 11.967 0 0012.03 24c6.647 0 12.032-5.385 12.032-12.031C24.062 5.385 18.677 0 12.031 0zm0 22.028c-1.81 0-3.586-.487-5.146-1.41l-.369-.22-3.827 1.004 1.02-3.73-.241-.384A9.974 9.974 0 012.03 12.03c0-5.514 4.486-10 10.001-10 5.514 0 10 4.486 10 10 0 5.514-4.486 10-10 10zm5.485-7.495c-.3-.15-1.777-.878-2.053-.978-.276-.1-.476-.15-.676.15-.2.3-.777.978-.953 1.178-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.488-.893-.796-1.496-1.78-1.67-2.08-.176-.3-.019-.462.13-.611.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.628-.925-2.228-.243-.585-.49-.505-.675-.515-.175-.01-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.026-1.05 2.5 0 1.475 1.075 2.9 1.225 3.1.15.2 2.113 3.227 5.12 4.526.715.309 1.274.494 1.71.633.719.229 1.373.197 1.89.12.576-.086 1.777-.726 2.027-1.426.25-.7.25-1.3.175-1.425-.075-.125-.275-.2-.575-.35z" />
          </svg>

          {/* Online Badge */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-neutral-900 rounded-full" />
        </a>

        {/* Small 'Show QR' button next to WhatsApp Icon */}
        <button
          onClick={() => setShowQrModal(true)}
          className="flex items-center gap-1.5 bg-neutral-900/90 hover:bg-neutral-800 border border-white/20 text-white text-xs font-semibold px-3 py-2.5 rounded-full shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="Show WhatsApp QR Code to scan"
        >
          <QrCode size={16} className="text-[#25D366]" />
          <span>Show QR</span>
        </button>

        {/* Quick Tooltip banner */}
        {showTooltip && (
          <div className="hidden md:flex items-center gap-2 bg-neutral-900/95 border border-white/15 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-2xl text-xs text-white animate-in fade-in slide-in-from-left-3 duration-300">
            <div className="flex flex-col">
              <span className="font-bold text-[#25D366] flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                Chat on WhatsApp
              </span>
              <span className="text-[11px] text-neutral-300">Direct Inquiries & Tour Booking</span>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-neutral-500 hover:text-white transition-colors ml-1 cursor-pointer p-0.5"
              title="Dismiss label"
            >
              <X size={13} />
            </button>
          </div>
        )}
      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-neutral-950 border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl text-center space-y-5 animate-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="space-y-1.5 pt-1">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] flex items-center justify-center mx-auto">
                <Smartphone size={24} />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight font-['Plus_Jakarta_Sans']">
                TGL Real Estate WhatsApp
              </h3>
              <p className="text-xs text-neutral-400">
                Scan with your phone camera or WhatsApp to contact us instantly.
              </p>
            </div>

            {/* QR Frame Container */}
            <div className="bg-white p-4 rounded-2xl shadow-inner inline-block border-4 border-emerald-500/20">
              <img
                src={qrCodeApiUrl}
                alt="TGL Real Estate WhatsApp QR Code"
                className="w-52 h-52 mx-auto object-contain rounded-lg"
              />
            </div>

            {/* Phone Info & Copy Action */}
            <div className="bg-neutral-900 border border-white/10 rounded-2xl p-3 flex items-center justify-between gap-2">
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                  Official Contact
                </span>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  +254 723 998 043
                </span>
              </div>
              <button
                onClick={handleCopyNumber}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Link Action */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowQrModal(false)}
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#25D366]/20"
            >
              <span>Open WhatsApp directly</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

