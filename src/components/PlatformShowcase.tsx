import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ChevronRight, CheckCircle2, TrendingUp, Sparkles, Truck, Package, ArrowUpRight } from 'lucide-react';
import { PlatformDetail, PlatformType } from '../types';

interface PlatformShowcaseProps {
  onSelectPlatform: (platform: PlatformType) => void;
}

export default function PlatformShowcase({ onSelectPlatform }: PlatformShowcaseProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformType>('amazon');

  const platforms: PlatformDetail[] = [
    {
      id: 'amazon',
      name: 'Amazon India',
      logoText: 'Amazon',
      accentColor: '#ff9900',
      borderColor: 'border-[#ff9900]',
      bgStyle: 'bg-amber-50 hover:bg-amber-100',
      hoverBgStyle: 'bg-amber-100',
      darkAccentColor: '#111111',
      description: 'Unlock FBA expansion, organic Search rankings, and highly profitable Sponsored Ads structures.',
      tagline: 'Become an Amazon Choice Seller',
      highlights: ['FBA Logistics Masterclass', 'Organic SEO & Buybox Win Formulas', 'Sponsored Brand/Product Ad Multipliers'],
      stats: [
        { label: 'Avg Sales Growth', value: '380%' },
        { label: 'Classes Conducted', value: '1,200+' }
      ],
      curriculum: [
        { title: 'A+ Listing Optimization', desc: 'Craft beautiful storefront layouts, rich descriptive text, and 3D mockups.' },
        { title: 'FBA Shipment & Inventory Hacks', desc: 'Avoid warehousing penalties, optimize box weight distribution, and lower ship costs.' },
        { title: 'PPC bidding & Keyword Mining', desc: 'Use search query reports to mine highly profitable long-tail e-commerce keywords.' }
      ]
    },
    {
      id: 'flipkart',
      name: 'Flipkart Hub',
      logoText: 'Flipkart',
      accentColor: '#2874f0',
      borderColor: 'border-[#2874f0]',
      bgStyle: 'bg-blue-50 hover:bg-blue-100',
      hoverBgStyle: 'bg-blue-100',
      darkAccentColor: '#f7cb15',
      description: 'Master Flipkart Assured (F-Assured), regional warehouses, and Big Billion Day (BBD) event prep.',
      tagline: 'Scale Beyond Limits in Tier-2/3 Markets',
      highlights: ['F-Assured Selection Badges', 'BBD Promotional Price Strategist', 'Fast Dispatch SLA Handlers'],
      stats: [
        { label: 'Avg Sales Growth', value: '290%' },
        { label: 'Successful Sellers', value: '850+' }
      ],
      curriculum: [
        { title: 'Flipkart Fulfillment (FA) Setup', desc: 'Qualify for Flipkart Assured badges to increase listing visibility by 2x.' },
        { title: 'Big Billion Day Campaign Hacks', desc: 'Plan stock 90 days in advance, set tier discount matrices, and secure featured banners.' },
        { title: 'SLA Breach Avoidance', desc: 'Configure rapid ship labels and logistics integrations to maintain 100% order compliance.' }
      ]
    },
    {
      id: 'myntra',
      name: 'Myntra Fashion',
      logoText: 'Myntra',
      accentColor: '#ff3f6c',
      borderColor: 'border-[#ff3f6c]',
      bgStyle: 'bg-rose-50 hover:bg-rose-100',
      hoverBgStyle: 'bg-rose-100',
      darkAccentColor: '#1a1a1a',
      description: 'High-margin fashion cataloging, style tagging, image guidelines, and returns optimization.',
      tagline: 'The Fashion & Lifestyle Elite Playbook',
      highlights: ['High-Ticket Brand Cataloging', 'Style & Fabric Keyword Tagging', 'Returns (RTO) Mitigation Suite'],
      stats: [
        { label: 'Gross Margin Boost', value: '45%' },
        { label: 'Fashion Experts', value: '420+' }
      ],
      curriculum: [
        { title: 'High-Quality Video Cataloging', desc: 'Leverage rich media requirements to lower fashion search abandonment rates.' },
        { title: 'Smart Style Tagging', desc: 'Optimize product metadata for filter matching (fabric, occasion, fit, length).' },
        { title: 'RTO (Return to Origin) Defense', desc: 'Analyze returning sizes, correct fitting guides, and establish strict qc checks.' }
      ]
    },
    {
      id: 'blinkit',
      name: 'Blinkit Instant',
      logoText: 'Blinkit',
      accentColor: '#f7cb15',
      borderColor: 'border-[#f7cb15]',
      bgStyle: 'bg-yellow-50 hover:bg-yellow-100',
      hoverBgStyle: 'bg-yellow-100',
      darkAccentColor: '#2e0a5c',
      description: 'Pioneer quick-commerce cataloging, Dark Store listing optimization, and minute-delivery supply chains.',
      tagline: 'Dominate 10-Minute Instant Commerce',
      highlights: ['Dark Store Allocation Formulas', 'Real-time Stock Sync APIs', 'Impulse Buying Visual Ads'],
      stats: [
        { label: 'Daily Orders Peak', value: '15k+' },
        { label: 'Classes Enrolled', value: '310+' }
      ],
      curriculum: [
        { title: 'Dark Store (Darkhouse) Onboarding', desc: 'Map geographical pins to distribute local inventory directly next to target buyers.' },
        { title: 'Dynamic Micro-Catalog Prep', desc: 'List groceries, consumer goods, and seasonal items tailored for late-night demand spikes.' },
        { title: 'Zero Out-of-Stock (OOS) Penalty Defense', desc: 'Sync local inventory levels to prevent dark store visibility blocks.' }
      ]
    },
    {
      id: 'quick-commerce',
      name: 'Zepto & Instamart',
      logoText: 'Quick-Comm',
      accentColor: '#8b5cf6',
      borderColor: 'border-[#8b5cf6]',
      bgStyle: 'bg-purple-50 hover:bg-purple-100',
      hoverBgStyle: 'bg-purple-100',
      darkAccentColor: '#ffffff',
      description: 'Master fast-moving consumer trends, flash campaigns, bundle discounts, and ultra-localized logistics.',
      tagline: 'Riding the Quick-Commerce Wave',
      highlights: ['Localized Hyperlocal Routing', 'Combo-Pack & Bundle Creator', 'Flash Sales Bidding Strategy'],
      stats: [
        { label: 'Growth YoY', value: '520%' },
        { label: 'B2B Partners', value: '190+' }
      ],
      curriculum: [
        { title: 'Smart Bundling & Combo Kits', desc: 'Package slow items with high-demand essentials to increase average order value (AOV).' },
        { title: 'Localized Demand Analytics', desc: 'Predict weather and festival-based item runs to stock micro-fulfillment hubs.' },
        { title: 'Ad Placement Bid Hacks', desc: 'Outbid competitors during active breakfast/dinner kitchen slots for instant product recall.' }
      ]
    }
  ];

  const currentPlatformDetails = platforms.find((p) => p.id === activePlatform) || platforms[0];

  return (
    <div id="platform-showcase-container" className="w-full">
      {/* Platform Horizontal Cards Selector */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {platforms.map((p) => {
          const isSelected = activePlatform === p.id;
          return (
            <motion.button
              key={p.id}
              onClick={() => setActivePlatform(p.id)}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={`text-left p-4 rounded-2xl border-4 border-black transition-all cursor-pointer flex flex-col justify-between h-[150px] shadow-neo relative overflow-hidden ${
                isSelected ? 'bg-white shadow-neo-xl translate-x-[-2px] translate-y-[-2px]' : p.bgStyle
              }`}
            >
              {/* Active check indicator inside button */}
              <div 
                className="absolute top-0 right-0 w-8 h-8 rounded-bl-xl border-l-2 border-b-2 border-black flex items-center justify-center font-mono text-xs font-bold transition-all"
                style={{ backgroundColor: p.accentColor, color: p.id === 'myntra' || p.id === 'quick-commerce' ? '#ffffff' : '#000000' }}
              >
                {isSelected ? '✓' : '+'}
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-stone-500">Mastery Course</span>
                <h3 className="font-bold text-lg leading-tight mt-1">{p.logoText}</h3>
              </div>

              <div className="flex justify-between items-center mt-2 pt-2 border-t border-dashed border-black/20">
                <span className="text-xs font-mono font-extrabold">{p.stats[0].value} Growth</span>
                <ChevronRight size={14} className="text-stone-700" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Dynamic Detail Panel */}
      <div className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 shadow-neo-lg relative">
        {/* Hand drawn absolute sparkles */}
        <div className="absolute -top-4 -right-4 bg-yellow-300 text-black border-2 border-black p-1.5 rounded-xl font-mono text-xs font-bold shadow-neo-sm animate-bounce flex items-center gap-1">
          <Sparkles size={14} />
          <span>Best Curriculum</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Intro and Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span 
                className="inline-block px-3 py-1 text-xs font-bold uppercase rounded-md border-2 border-black shadow-neo-sm"
                style={{ backgroundColor: currentPlatformDetails.accentColor, color: currentPlatformDetails.id === 'myntra' || currentPlatformDetails.id === 'quick-commerce' ? '#ffffff' : '#000000' }}
              >
                PLATFORM: {currentPlatformDetails.id.toUpperCase()}
              </span>
              <span className="font-mono text-xs text-stone-500">SellersXpert Premium</span>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 leading-tight">
                {currentPlatformDetails.name} E-Commerce Syllabus
              </h2>
              <p className="font-doodle text-amber-600 text-lg mt-1 font-bold">
                "{currentPlatformDetails.tagline}"
              </p>
            </div>

            <p className="text-stone-700 text-sm leading-relaxed">
              {currentPlatformDetails.description} Our curriculum is designed by active multi-crore sellers who implement these exact templates daily on {currentPlatformDetails.logoText}.
            </p>

            {/* Platform metrics */}
            <div className="grid grid-cols-2 gap-4">
              {currentPlatformDetails.stats.map((stat, i) => (
                <div key={i} className="p-3 bg-stone-50 border-2 border-black rounded-xl shadow-neo-sm">
                  <div className="text-2xl font-black" style={{ color: currentPlatformDetails.accentColor }}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-mono text-stone-500 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Button */}
            <button
              onClick={() => {
                onSelectPlatform(currentPlatformDetails.id);
                // Scroll to lead form smoothly
                const formEl = document.getElementById('enrollment-form-section');
                if (formEl) {
                  formEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full py-3 px-4 border-2 border-black rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 cursor-pointer transition-all hover:bg-stone-50 active:translate-y-0.5 shadow-neo"
              style={{ backgroundColor: currentPlatformDetails.accentColor, color: currentPlatformDetails.id === 'myntra' || currentPlatformDetails.id === 'quick-commerce' ? '#ffffff' : '#000000' }}
            >
              <span>Enroll in {currentPlatformDetails.logoText} Masterclass</span>
              <ArrowUpRight size={16} />
            </button>
          </div>

          {/* Right Block: Complete Syllabus Syllabus */}
          <div className="lg:col-span-7 bg-stone-50 border-4 border-black rounded-2xl p-6">
            <h4 className="font-mono text-xs uppercase tracking-wider text-stone-500 mb-4 pb-2 border-b-2 border-black/10 flex items-center gap-1.5 font-bold">
              <Package size={14} />
              SellersXpert Signature Syllabus Chapters
            </h4>

            <div className="space-y-4">
              {currentPlatformDetails.curriculum.map((item, idx) => (
                <div key={idx} className="bg-white border-2 border-black p-4 rounded-xl shadow-neo-sm hover:translate-y-[-2px] transition-all">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-black text-white text-xs font-mono flex items-center justify-center shrink-0 font-bold mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h5 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                        {item.title}
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-mono px-1.5 py-0.5 rounded border border-emerald-300 font-bold">
                          PRO TIP
                        </span>
                      </h5>
                      <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Platform highlights bullet checklists */}
            <div className="mt-6 pt-4 border-t-2 border-dashed border-black/10">
              <h5 className="font-mono text-xs font-extrabold text-stone-700 uppercase mb-3">What we provide with this platform:</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {currentPlatformDetails.highlights.map((h, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-stone-600">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                    <span className="font-sans">{h}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
