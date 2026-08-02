import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, MessageSquare, PhoneCall, ExternalLink, ShieldCheck, FileText, Home, Globe } from 'lucide-react';

interface FAQItem {
  id: string;
  category: 'Land & Titles' | 'Rental Management' | 'Diaspora & Payments' | 'General';
  question: string;
  answer: string;
  icon?: React.ReactNode;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Land & Titles',
    question: 'What is the process for land registration in Kenya?',
    answer: 'Land registration with TGL Real Estate follows a transparent 4-step verified process: \n1. Official Search & Due Diligence: We conduct an official search at the Ministry of Lands registry to confirm clean ownership and legal title status.\n2. Sale Agreement Drafting: Accredited legal advocates draft the formal sale agreement outlining terms, beacon boundaries, and payment schedules.\n3. Stamp Duty & Valuation: We facilitate property valuation and stamp duty payments through KRA iTax.\n4. Direct Title Deed Transfer: The Ministry of Lands transfers the title deed directly into your name or corporate entity with registered beacon certificates.',
    icon: <FileText size={18} className="text-[#25D366]" />,
  },
  {
    id: 'faq-2',
    category: 'Rental Management',
    question: 'How do I manage my rental units through TGL Real Estate?',
    answer: 'We offer full-service property and rental management tailored for landlords and property investors:\n• Tenant Vetting & Placement: Rigorous background, credit, and employment checks on prospective tenants.\n• Automated Rent Collection: Timely monthly disbursements directly to your bank account with itemized statements.\n• Maintenance & Inspections: Routine physical inspections, repair coordination, and emergency 24/7 maintenance.\n• Lease Compliance & Legal Protection: Professionally executed tenancy agreements in accordance with Kenyan rental laws.',
    icon: <Home size={18} className="text-[#25D366]" />,
  },
  {
    id: 'faq-3',
    category: 'Diaspora & Payments',
    question: 'Can diaspora clients or non-Kenyans purchase land and properties safely?',
    answer: 'Absolutely! Over 40% of our clients reside in the US, UK, Europe, and Gulf region. We provide seamless remote acquisition services including 3D virtual site tours, legal Power of Attorney execution, secure bank escrow wires, and live video walkthroughs with our project directors. Title deeds can be safely dispatched via tracked courier (DHL/FedEx) or held in secure custody.',
    icon: <Globe size={18} className="text-[#25D366]" />,
  },
  {
    id: 'faq-4',
    category: 'Land & Titles',
    question: 'Are TGL land plots fully serviced with water, power, and road access?',
    answer: 'Yes. All TGL prime plots come fully beaconed with all-weather murram or tarmac access roads, close proximity to mains electricity transformers, and access to piped council water or borehole connections. Key developments also feature gated perimeters and street lighting.',
    icon: <ShieldCheck size={18} className="text-[#25D366]" />,
  },
  {
    id: 'faq-5',
    category: 'Diaspora & Payments',
    question: 'What payment terms and installment plans are available?',
    answer: 'We offer flexible payment structures to suit your cash flow. You can reserve any plot with a 20% initial deposit and spread the balance over 3 to 12 interest-free monthly installments. We also partner with leading Kenyan banks and SACCOs for mortgage financing.',
    icon: <HelpCircle size={18} className="text-[#25D366]" />,
  },
  {
    id: 'faq-6',
    category: 'General',
    question: 'How can I schedule a physical site visit or virtual property tour?',
    answer: 'Free group site visits depart from our Nairobi offices every Wednesday and Saturday at 9:00 AM with transport provided. You can schedule a private physical tour or a 1-on-1 virtual video inspection anytime by clicking "Schedule Tour" or contacting our team via WhatsApp at +254 723 998 043.',
    icon: <PhoneCall size={18} className="text-[#25D366]" />,
  },
];

interface FAQSectionProps {
  onBookConsultation?: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onBookConsultation }) => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1']);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categories = ['All', 'Land & Titles', 'Rental Management', 'Diaspora & Payments', 'General'];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const whatsappUrl = `https://wa.me/254723998043?text=${encodeURIComponent('Hello TGL Real Estate! I have a question regarding land registration / property management.')}`;

  return (
    <section className="bg-neutral-950/80 border border-white/10 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase">
            <HelpCircle size={14} />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            Clear Answers to Your Real Estate & Property Questions
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Everything you need to know about purchasing land, title deeds, rental management, and diaspora property investments in Kenya.
          </p>
        </div>

        {/* Quick Search */}
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-white/15 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white transition-all placeholder:text-neutral-500 shadow-inner"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pt-2 border-b border-white/10 pb-4 relative z-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-white text-black shadow-lg scale-105'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-3 relative z-10">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 text-neutral-500 space-y-2">
            <HelpCircle size={36} className="mx-auto text-neutral-600" />
            <p className="text-sm font-semibold text-neutral-400">No matching questions found</p>
            <p className="text-xs">Try searching for different terms or reset category filter.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-neutral-900/90 border-emerald-500/40 shadow-xl'
                    : 'bg-neutral-900/40 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-neutral-800 border border-white/10 group-hover:border-white/20 transition-colors">
                      {faq.icon || <HelpCircle size={18} className="text-[#25D366]" />}
                    </div>
                    <span className="font-bold text-white text-sm sm:text-base font-['Plus_Jakarta_Sans'] group-hover:text-emerald-300 transition-colors">
                      {faq.question}
                    </span>
                  </div>

                  <div className={`p-1.5 rounded-full bg-white/5 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-white/10 text-emerald-400' : 'text-neutral-400'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-white/5 text-neutral-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line animate-in fade-in duration-200">
                    <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-2">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer Call to Action */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-950 border border-white/15 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 shadow-lg">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-base font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
            <span>Still have a question?</span>
          </h4>
          <p className="text-xs text-neutral-400">
            Speak directly with a licensed TGL Real Estate advisor or legal specialist.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {onBookConsultation && (
            <button
              onClick={onBookConsultation}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-all cursor-pointer shadow-md"
            >
              Request Consultation
            </button>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-[#25D366]/20"
          >
            <MessageSquare size={14} />
            <span>Chat on WhatsApp</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </section>
  );
};
