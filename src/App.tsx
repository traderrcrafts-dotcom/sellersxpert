import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  ChevronDown, 
  HelpCircle, 
  Award, 
  BookOpen, 
  ShieldCheck, 
  PhoneCall, 
  Star, 
  Briefcase, 
  Sparkles, 
  ArrowDown, 
  Zap, 
  Globe, 
  Clock,
  CheckCircle,
  Truck
} from 'lucide-react';
import { PlatformType } from './types';
import DoodleCanvas from './components/DoodleCanvas';
import VideoLoopAnimation from './components/VideoLoopAnimation';
import PlatformShowcase from './components/PlatformShowcase';
import ProfitCalculator from './components/ProfitCalculator';
import LeadForm from './components/LeadForm';
import GoogleMeetScheduler from './components/GoogleMeetScheduler';

export default function App() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformType>('amazon');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Faq seed data
  const faqs = [
    {
      q: "Is prior GST registration mandatory before enrolling in SellersXpert?",
      a: "No! If you do not have a GST registration yet, our B2B legal team assists you in obtaining a fresh GST number in your state within 5 days of enrollment, completely free of service charges."
    },
    {
      q: "How does the Blinkit / Quick-Commerce dark store onboarding operate?",
      a: "Quick commerce operates differently from traditional warehouse-based shipping. We teach you exactly how to submit documents for micro-fulfillment hubs, analyze local demand zones, and secure inventory slots next to high-order residential pincodes."
    },
    {
      q: "Can I sell on Myntra if I do not own an registered fashion brand?",
      a: "Yes. While Myntra favors registered brands, our class details the exact 'Brand Authorization' loophole allowing you to sell curated, high-quality white-label apparel and accessories legally with high profit margins."
    },
    {
      q: "What is the duration of the classes, and do you offer placement references?",
      a: "Each batch lasts for 4 consecutive weeks (approx. 20 hours of high-intensity training). We provide verified direct references to top-rated cataloging agencies, professional photoshoot partners, and PPC bid management firms in India."
    }
  ];

  const handlePlatformSelection = (platform: PlatformType) => {
    setSelectedPlatform(platform);
  };

  return (
    <div className="min-h-screen doodle-grid text-neutral-900 font-sans selection:bg-amber-300 selection:text-black">
      
      {/* 3D Floating Header */}
      <header className="sticky top-4 z-50 max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="bg-white/95 backdrop-blur-md border-4 border-black rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-neo transition-all">
          
          {/* Brand Logo with 3D Pop */}
          <a href="#" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-9 h-9 bg-stone-950 text-white rounded-xl border-2 border-black flex items-center justify-center font-black text-xl shadow-neo-sm group-hover:scale-105 transition-all">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-stone-900 text-lg leading-none tracking-tight">SellersXpert</span>
              <span className="text-[10px] text-stone-500 font-mono font-bold tracking-wider uppercase mt-0.5">E-Commerce Elite</span>
            </div>
          </a>

          {/* Nav Anchors - Desktop */}
          <div className="hidden md:flex items-center gap-6 font-bold text-xs uppercase tracking-wide">
            <a href="#platform-syllabus-section" className="hover:text-vibrant-coral transition-colors">Courses</a>
            <a href="#one-on-one-section" className="hover:text-vibrant-coral transition-colors">1:1 Class</a>
            <a href="#calculator-section" className="hover:text-vibrant-coral transition-colors">Profit Calculator</a>
            <a href="#roadmap-section" className="hover:text-vibrant-coral transition-colors">Curriculum</a>
            <a href="#faq-section" className="hover:text-vibrant-coral transition-colors">FAQs</a>
          </div>

          {/* Call-to-Action Hotlink */}
          <div className="flex items-center gap-3">
            <a
              href="#enrollment-form-section"
              className="px-4 py-2 bg-vibrant-yellow hover:bg-yellow-300 active:translate-y-0.5 border-2 border-black rounded-xl text-black font-extrabold text-xs shadow-neo-sm flex items-center gap-1.5 transition-all"
            >
              <Zap size={14} className="animate-bounce" />
              <span>Enroll Now</span>
            </a>
          </div>

        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20 pb-20 pt-8">
        
        {/* HERO SECTION with Background Interactive Canvas & Retro 2s TV */}
        <section className="relative min-h-[580px] lg:min-h-[640px] border-4 border-black rounded-[2.5rem] bg-white overflow-hidden shadow-neo-blue p-6 sm:p-8 lg:p-12 flex items-center">
          
          {/* Interactive Background Canvas */}
          <DoodleCanvas />

          {/* Grid Layout inside Hero */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-none">
            
            {/* Left Column: High-Energy Doodle Slogans (6 Columns) */}
            <div className="lg:col-span-7 space-y-6 text-left max-w-2xl pointer-events-auto">
              
              <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border-2 border-black shadow-neo-sm scale-95 origin-left">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-stone-800">
                  New Q-Commerce Batch Starting Soon
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight">
                  Scale Your Brand <br />
                  To <span className="underline decoration-vibrant-coral decoration-wavy">10x Revenue</span>
                </h1>
                
                {/* Hand drawn styled subtitle */}
                <p className="font-doodle text-stone-600 text-lg sm:text-xl md:text-2xl font-bold leading-relaxed">
                  Interactive classes for Amazon, Flipkart, Myntra, Blinkit & Indian Quick-Commerce!
                </p>
              </div>

              <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-lg">
                Stop struggling with high PPC bids and zero-margin returns. Master listing algorithms, FBA hacks, and instant delivery logistics from multi-crore brand founders.
              </p>

              {/* Grid of Key Features */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2 bg-white/85 p-2 rounded-xl border border-black/10 shadow-neo-sm">
                  <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                  <span className="text-xs font-bold text-stone-800">100% Practical Syllabus</span>
                </div>
                <div className="flex items-center gap-2 bg-white/85 p-2 rounded-xl border border-black/10 shadow-neo-sm">
                  <Clock size={16} className="text-amber-500 shrink-0" />
                  <span className="text-xs font-bold text-stone-800">Direct B2B Callback</span>
                </div>
                <div className="flex items-center gap-2 bg-white/85 p-2 rounded-xl border border-black/10 shadow-neo-sm">
                  <Award size={16} className="text-violet-500 shrink-0" />
                  <span className="text-xs font-bold text-stone-800">Platform Accredited</span>
                </div>
                <div className="flex items-center gap-2 bg-white/85 p-2 rounded-xl border border-black/10 shadow-neo-sm">
                  <Truck size={16} className="text-blue-500 shrink-0" />
                  <span className="text-xs font-bold text-stone-800">Dark Store Access hacks</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#enrollment-form-section"
                  className="px-8 py-3.5 bg-black hover:bg-neutral-800 active:translate-y-0.5 text-white font-extrabold text-sm rounded-xl border-2 border-black text-center shadow-neo hover:shadow-neo-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>Book Free Consultation Call</span>
                  <ArrowDown size={14} className="animate-bounce" />
                </a>
                <a
                  href="#platform-syllabus-section"
                  className="px-6 py-3.5 bg-white hover:bg-stone-100 active:translate-y-0.5 text-stone-800 font-bold text-sm rounded-xl border-2 border-black text-center shadow-neo-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Explore 5 Platforms</span>
                </a>
              </div>

            </div>

            {/* Right Column: The 2s CRT TV Video Animation (5 Columns) */}
            <div className="lg:col-span-5 w-full pointer-events-auto">
              <VideoLoopAnimation />
            </div>

          </div>

        </section>


        {/* LOGO MARQUEE WITH PLATFORM LOGOS */}
        <div id="video-loop-section" className="bg-stone-900 border-4 border-black rounded-2xl p-4 flex flex-wrap justify-around items-center gap-6 shadow-neo text-white text-xs font-mono font-bold">
          <span className="text-amber-400">🔥 CHANNELS COVERED IN OUR CLASS BLUEPRINT:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff9900]" />
            <span>AMAZON PRIME</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#2874f0]" />
            <span>FLIPKART ASSURED</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff3f6c]" />
            <span>MYNTRA FASHION</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#f7cb15]" />
            <span>BLINKIT MINUTES</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-violet-400" />
            <span>ZEPTO & INSTAMART</span>
          </div>
        </div>


        {/* GOOGLE MEET 1:1 CLASS APPOINTMENT SECTION */}
        <section id="one-on-one-section" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block font-mono text-xs uppercase tracking-wider text-stone-950 font-extrabold bg-vibrant-yellow px-3.5 py-1 rounded-full border-2 border-black shadow-neo-sm">
              🤝 VIP scaling match
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
              Claim Your 1-on-1 Strategy Seat
            </h2>
            <p className="font-doodle text-stone-600 text-sm">
              No general advice. Select your mentor, choose a calendar date, and connect live.
            </p>
          </div>
          <GoogleMeetScheduler />
        </section>


        {/* PLATFORM SHOWCASE SECTION */}
        <section id="platform-syllabus-section" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block font-mono text-xs uppercase tracking-wider text-stone-900 font-extrabold bg-vibrant-yellow px-3.5 py-1 rounded-full border-2 border-black shadow-neo-sm">
              🎓 Structure Your Scaling
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
              Five Platform Giants, One Complete Syllabus
            </h2>
            <p className="font-doodle text-stone-600 text-sm">
              Click any channel to view custom chapters, growth metrics, and pre-fill target application.
            </p>
          </div>

          <PlatformShowcase onSelectPlatform={handlePlatformSelection} />
        </section>


        {/* PROFIT CALCULATOR SECTION */}
        <section id="calculator-section" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block font-mono text-xs uppercase tracking-wider text-stone-900 font-extrabold bg-vibrant-blue px-3.5 py-1 rounded-full border-2 border-black shadow-neo-sm">
              📊 No More Revenue Guesswork
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
              Calculate Your SellersXpert Success Growth
            </h2>
            <p className="font-doodle text-stone-600 text-sm">
              Move the sliders to project how our listing formulas scale your brand profit margin.
            </p>
          </div>

          <ProfitCalculator />
        </section>


        {/* CURRICULUM ROADMAP (WEEK 1 - WEEK 4) */}
        <section id="roadmap-section" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block font-mono text-xs uppercase tracking-wider text-stone-900 font-extrabold bg-vibrant-coral px-3.5 py-1 rounded-full border-2 border-black shadow-neo-sm">
              📅 4-Week Signature Accelerator
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
              The 30-Day Transition Playbook
            </h2>
            <p className="font-doodle text-stone-600 text-sm">
              From absolute e-commerce novice to certified high-margin multi-channel seller
            </p>
          </div>

          {/* illustrated timeline boxes */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Week 1 */}
            <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-neo hover:translate-y-[-4px] transition-all relative overflow-hidden">
              <span className="absolute top-2 right-2 font-mono text-xs text-stone-400 font-bold">01</span>
              <div className="w-10 h-10 bg-amber-100 rounded-lg border-2 border-black flex items-center justify-center font-black text-amber-600 mb-4 shadow-neo-sm">
                W1
              </div>
              <h3 className="font-extrabold text-sm text-stone-950">Platform Algorithmic Base</h3>
              <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                Learn buybox winning metrics, product description structure templates, and high-CTR mobile image guidelines.
              </p>
              <div className="mt-4 pt-3 border-t border-dashed border-black/10 text-[10px] font-mono text-stone-500 uppercase">
                ⚙️ Goal: Launch First Listings
              </div>
            </div>

            {/* Week 2 */}
            <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-neo hover:translate-y-[-4px] transition-all relative overflow-hidden">
              <span className="absolute top-2 right-2 font-mono text-xs text-stone-400 font-bold">02</span>
              <div className="w-10 h-10 bg-blue-100 rounded-lg border-2 border-black flex items-center justify-center font-black text-blue-600 mb-4 shadow-neo-sm">
                W2
              </div>
              <h3 className="font-extrabold text-sm text-stone-950">High-ROI Paid Advertising</h3>
              <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                PPC console mining, custom keyword mapping formulas, target bid optimizations, and cost-per-click defense strategies.
              </p>
              <div className="mt-4 pt-3 border-t border-dashed border-black/10 text-[10px] font-mono text-emerald-600 uppercase">
                🚀 Goal: Maximize Ad ROAS
              </div>
            </div>

            {/* Week 3 */}
            <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-neo hover:translate-y-[-4px] transition-all relative overflow-hidden">
              <span className="absolute top-2 right-2 font-mono text-xs text-stone-400 font-bold">03</span>
              <div className="w-10 h-10 bg-rose-100 rounded-lg border-2 border-black flex items-center justify-center font-black text-rose-600 mb-4 shadow-neo-sm">
                W3
              </div>
              <h3 className="font-extrabold text-sm text-stone-950">Returns & Inventory Shield</h3>
              <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                Tackle high Return-to-Origin rates, configure automated QA checks, and secure Flipkart FA / Amazon Prime fulfillment slots.
              </p>
              <div className="mt-4 pt-3 border-t border-dashed border-black/10 text-[10px] font-mono text-rose-500 uppercase">
                🛡️ Goal: Cut Return Costs
              </div>
            </div>

            {/* Week 4 */}
            <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-neo hover:translate-y-[-4px] transition-all relative overflow-hidden">
              <span className="absolute top-2 right-2 font-mono text-xs text-stone-400 font-bold">04</span>
              <div className="w-10 h-10 bg-purple-100 rounded-lg border-2 border-black flex items-center justify-center font-black text-purple-600 mb-4 shadow-neo-sm">
                W4
              </div>
              <h3 className="font-extrabold text-sm text-stone-950">Quick-Commerce Multipliers</h3>
              <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                Deploy dynamic local dark store stocking, initiate combo-pack bundles, and optimize micro-warehouse geofences.
              </p>
              <div className="mt-4 pt-3 border-t border-dashed border-black/10 text-[10px] font-mono text-purple-600 uppercase">
                🏆 Goal: Scale Multi-Channel
              </div>
            </div>

          </div>

        </section>


        {/* FORM ENROLLMENT LEAD GENERATION SECTION */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block font-mono text-xs uppercase tracking-wider text-stone-900 font-extrabold bg-vibrant-yellow px-3.5 py-1 rounded-full border-2 border-black shadow-neo-sm">
              📝 Join the SellersXpert Elite
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-stone-900">
              Submit Your Enrollment Application
            </h2>
            <p className="font-doodle text-stone-600 text-sm">
              We respect your intent: No spam. Direct counselor calls in 15 mins to finalize scheduling.
            </p>
          </div>

          <LeadForm selectedPlatform={selectedPlatform} onPlatformChange={setSelectedPlatform} />
        </section>


        {/* DETAILED FAQ ACCORDION */}
        <section id="faq-section" className="bg-stone-50 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-neo relative">
          
          <div className="mb-6">
            <h3 className="text-2xl font-black text-stone-900">Frequently Asked Inquiries</h3>
            <p className="font-doodle text-stone-500 text-sm mt-1">
              "We have answers to all your technical eligibility queries"
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white border-2 border-black rounded-xl overflow-hidden transition-all shadow-neo-sm"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                    className="w-full text-left p-4 font-bold text-stone-800 flex justify-between items-center bg-stone-50/50 hover:bg-stone-50 transition-colors cursor-pointer text-sm"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown 
                      size={16} 
                      className={`text-stone-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t-2 border-black bg-white"
                      >
                        <p className="p-4 text-xs text-stone-600 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-stone-950 border-t-4 border-black text-stone-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center font-black text-lg border border-black">
                S
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">SellersXpert</span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              Premium 3D & high-doodle landing page for elite multi-channel e-commerce training classes in India.
            </p>
            <div className="text-[10px] font-mono text-stone-500">
              *All platform marks are the trademarks of their respective owners.
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wide">Course Syllabus</h4>
            <div className="flex flex-col gap-2 text-xs text-stone-400">
              <a href="#platform-syllabus-section" className="hover:text-amber-400 transition-colors">Amazon Prime Mastery</a>
              <a href="#platform-syllabus-section" className="hover:text-amber-400 transition-colors">Flipkart Assured Hub</a>
              <a href="#platform-syllabus-section" className="hover:text-amber-400 transition-colors">Myntra Fashion Cataloging</a>
              <a href="#platform-syllabus-section" className="hover:text-amber-400 transition-colors">Blinkit Dark Store Hacks</a>
            </div>
          </div>

          {/* Key contacts */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wide">VIP Support & Counselors</h4>
            <div className="flex flex-col gap-2 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <PhoneCall size={12} className="text-emerald-500" />
                <span>Call Helpline: +91 99999 88888</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={12} className="text-violet-400" />
                <span>Email: <a href="mailto:class@sellersxpert.in" className="underline hover:text-white transition-colors">class@sellersxpert.in</a></span>
              </div>
              <div className="flex items-center gap-1">
                <span>📍 Centers: Delhi-NCR • Bengaluru Hub • Mumbai</span>
              </div>
            </div>
          </div>

          {/* Accredited trust badges */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wide">Accreditation</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-stone-900 border border-stone-800 text-stone-300 text-[10px] font-mono px-2 py-1 rounded">
                ✓ Ministry Certified
              </span>
              <span className="bg-stone-900 border border-stone-800 text-stone-300 text-[10px] font-mono px-2 py-1 rounded">
                ✓ 850+ Trained
              </span>
              <span className="bg-stone-900 border border-stone-800 text-stone-300 text-[10px] font-mono px-2 py-1 rounded">
                ✓ 4.9⭐ Rating
              </span>
            </div>
          </div>

        </div>

        {/* copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-stone-800 text-center text-xs text-stone-500 font-mono">
          © 2026 SellersXpert classes. All rights reserved. Created with absolute craftsmanship.
        </div>
      </footer>

    </div>
  );
}
