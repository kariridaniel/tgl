import React, { useState, useEffect } from 'react';
import { SplitHeroCard } from './components/SplitHeroCard';
import { GetStartedModal } from './components/GetStartedModal';
import { HotListingsModal } from './components/HotListingsModal';
import { TourSchedulerModal } from './components/TourSchedulerModal';
import { LandSalesSection } from './components/LandSalesSection';
import { LandPlotModal } from './components/LandPlotModal';
import { AddPlotModal } from './components/AddPlotModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ConsultationsInboxModal } from './components/ConsultationsInboxModal';
import { LandHeritageSection } from './components/LandHeritageSection';
import { FAQSection } from './components/FAQSection';
import { TikTokShowcase } from './components/TikTokShowcase';
import { RentalManagementSection } from './components/RentalManagementSection';
import { Footer } from './components/Footer';
import { LandPlot } from './types';
import { sampleLandPlots } from './data/landData';
import { PhoneCall, Plus, ShieldCheck, LogOut, Inbox, Sparkles } from 'lucide-react';
import { getStoredConsultations } from './utils/consultationStore';

export default function App() {
  const [plots, setPlots] = useState<LandPlot[]>(() => {
    try {
      const saved = localStorage.getItem('tgl_land_plots_data');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading stored plots', e);
    }
    return sampleLandPlots;
  });

  useEffect(() => {
    try {
      localStorage.setItem('tgl_land_plots_data', JSON.stringify(plots));
    } catch (e) {
      console.error('Error saving plots', e);
    }
  }, [plots]);

  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [isHotListingsOpen, setIsHotListingsOpen] = useState(false);
  const [isTourScheduleOpen, setIsTourScheduleOpen] = useState(false);
  const [isAddPlotModalOpen, setIsAddPlotModalOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [selectedPropertyForTour, setSelectedPropertyForTour] = useState<string | undefined>();
  
  // Land plot modal state
  const [selectedLandPlot, setSelectedLandPlot] = useState<LandPlot | null>(null);
  const [isLandPlotModalOpen, setIsLandPlotModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Keyboard shortcut listener for discrete Admin login (Ctrl + Shift + A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminAuthOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAdminSuccess = () => {
    setIsAdmin(true);
    showToast("🔓 Admin authenticated. Listing controls unlocked.");
  };

  const handleLogoutAdmin = () => {
    setIsAdmin(false);
    showToast("👤 Logged out of Admin Mode.");
  };

  const handleAddPlot = (newPlot: LandPlot) => {
    setPlots((prev) => [newPlot, ...prev]);
    showToast(`Successfully added listing: "${newPlot.title}"`);
  };

  const handleDeletePlot = (plotId: string) => {
    const plotToDelete = plots.find((p) => p.id === plotId);
    if (!plotToDelete) return;

    if (window.confirm(`Are you sure you want to delete "${plotToDelete.title}"? This action cannot be undone.`)) {
      setPlots((prev) => prev.filter((p) => p.id !== plotId));
      if (selectedLandPlot?.id === plotId) {
        setIsLandPlotModalOpen(false);
        setSelectedLandPlot(null);
      }
      showToast(`Deleted listing: "${plotToDelete.title}"`);
    }
  };

  const handleUpdatePlotStatus = (plotId: string, newStatus: LandPlot['status']) => {
    setPlots((prev) =>
      prev.map((p) => (p.id === plotId ? { ...p, status: newStatus } : p))
    );
    const plot = plots.find((p) => p.id === plotId);
    showToast(`Updated "${plot?.title || 'Listing'}" status to "${newStatus}"`);
  };

  const handleOpenTourWithProperty = (propertyTitle?: string) => {
    setSelectedPropertyForTour(propertyTitle);
    setIsTourScheduleOpen(true);
  };

  const handleInspectLandPlot = (plot: LandPlot) => {
    setSelectedLandPlot(plot);
    setIsLandPlotModalOpen(true);
  };

  const handleReserveLandPlot = (plotTitle: string, acreage: number) => {
    setIsLandPlotModalOpen(false);
    handleOpenTourWithProperty(`Land Lot: ${plotTitle} (${acreage} Acres)`);
    showToast(`Site inspection requested for ${plotTitle}`);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black pt-4 font-['Plus_Jakarta_Sans']">
      
      {/* Top Contact & Service Bar */}
      <div className="max-w-6xl mx-auto mb-4 px-3 sm:px-6 md:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-neutral-900/90 border border-white/10 rounded-2xl p-2.5 px-5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
              TGL Real Estate Ltd • Rental Management, Property & Land Sales
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Admin Controls (Only visible when logged in as Admin) */}
            {isAdmin && (
              <>
                <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full text-[11px] font-bold text-amber-300">
                  <ShieldCheck size={12} className="text-amber-400" />
                  <span>Admin Mode</span>
                </div>

                <button
                  onClick={() => setIsInboxOpen(true)}
                  className="bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold px-3 py-1 rounded-full transition-all flex items-center gap-1.5 cursor-pointer border border-white/20"
                >
                  <Inbox size={13} className="text-emerald-400" />
                  <span>Consultations Inbox</span>
                  {getStoredConsultations().filter(c => c.status === 'New').length > 0 && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </button>

                <button
                  onClick={() => setIsAddPlotModalOpen(true)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold px-3 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer shadow-sm animate-pulse"
                >
                  <Plus size={13} />
                  <span>Add Listing</span>
                </button>

                <button
                  onClick={handleLogoutAdmin}
                  className="bg-white/5 border border-white/10 hover:bg-white/15 text-neutral-400 hover:text-white text-xs px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer"
                  title="Logout Admin"
                >
                  <LogOut size={12} />
                  <span>Exit</span>
                </button>

                <span className="text-neutral-700">|</span>
              </>
            )}

            <a
              href="tel:0723998043"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors"
            >
              <PhoneCall size={13} />
              0723 998 043
            </a>
            <span className="text-neutral-600">|</span>
            <a
              href="tel:0716231513"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors"
            >
              <PhoneCall size={13} />
              0716 231 513
            </a>
          </div>
        </div>
      </div>

      {/* Main Container Renderings */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 md:px-10 space-y-8 md:space-y-10">
        
        {/* Single Second Hero Section (Split Hero Card) */}
        <section aria-label="Main Hero Section">
          <SplitHeroCard
            onGetStartedClick={() => setIsGetStartedOpen(true)}
            onHotListingsClick={() => setIsHotListingsOpen(true)}
            onTourScheduleClick={() => handleOpenTourWithProperty(undefined)}
          />
        </section>

        {/* RENTAL MANAGEMENT, PROPERTY & LAND SALES SECTION */}
        <RentalManagementSection
          onContactClick={(service) => {
            handleOpenTourWithProperty(`Inquiry: ${service}`);
            showToast(`Consultation requested for ${service}. Call 0723998043 / 0716231513`);
          }}
        />

        {/* LAND SALES SHOWCASE SECTION */}
        <LandSalesSection
          plots={plots}
          onSelectPlotForDetail={handleInspectLandPlot}
          onInquireLand={(title, acres) => handleReserveLandPlot(title, acres)}
          onAddNewPlotClick={() => setIsAddPlotModalOpen(true)}
          onDeletePlot={handleDeletePlot}
          onUpdatePlotStatus={handleUpdatePlotStatus}
          isAdmin={isAdmin}
        />

        {/* TIKTOK REAL ESTATE SHOWCASE (@tgl_realestate) */}
        <TikTokShowcase
          onBookSiteVisit={(title) => handleOpenTourWithProperty(title)}
        />

        {/* LAND HERITAGE & TRUST SECTION */}
        <LandHeritageSection
          onBookConsultation={() => handleOpenTourWithProperty("Land Acquisition Advisory Consultation")}
        />

        {/* FREQUENTLY ASKED QUESTIONS (FAQ) SECTION */}
        <FAQSection
          onBookConsultation={() => handleOpenTourWithProperty("General Real Estate Consultation")}
        />

      </main>

      {/* FOOTER */}
      <Footer 
        onGetStartedClick={() => setIsGetStartedOpen(true)}
        onAdminLoginClick={() => setIsAdminAuthOpen(true)}
        isAdmin={isAdmin}
        onLogoutAdmin={handleLogoutAdmin}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white border border-white/20 px-4 py-3 rounded-2xl shadow-2xl text-xs sm:text-sm font-medium animate-in slide-in-from-bottom-5 duration-200 flex items-center gap-2">
          <Sparkles size={16} className="text-amber-400" />
          {toastMessage}
        </div>
      )}

      {/* Interactive Modals */}
      <GetStartedModal
        isOpen={isGetStartedOpen}
        onClose={() => setIsGetStartedOpen(false)}
      />

      <HotListingsModal
        isOpen={isHotListingsOpen}
        onClose={() => setIsHotListingsOpen(false)}
        onScheduleTourForListing={(title) => handleOpenTourWithProperty(title)}
      />

      <TourSchedulerModal
        isOpen={isTourScheduleOpen}
        onClose={() => {
          setIsTourScheduleOpen(false);
          setSelectedPropertyForTour(undefined);
        }}
        preselectedProperty={selectedPropertyForTour}
      />

      <LandPlotModal
        plot={selectedLandPlot}
        isOpen={isLandPlotModalOpen}
        onClose={() => {
          setIsLandPlotModalOpen(false);
          setSelectedLandPlot(null);
        }}
        onReservePlot={handleReserveLandPlot}
        onDeletePlot={handleDeletePlot}
        onUpdatePlotStatus={handleUpdatePlotStatus}
        isAdmin={isAdmin}
      />

      <AddPlotModal
        isOpen={isAddPlotModalOpen}
        onClose={() => setIsAddPlotModalOpen(false)}
        onAddPlot={handleAddPlot}
      />

      <AdminAuthModal
        isOpen={isAdminAuthOpen}
        onClose={() => setIsAdminAuthOpen(false)}
        onSuccess={handleAdminSuccess}
      />

      <ConsultationsInboxModal
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
      />

      {/* Floating Direct WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}

