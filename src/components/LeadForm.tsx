import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, User, Briefcase, ChevronRight, CheckCircle, Flame, Users, Sparkles, Send, MapPin, Share2 } from 'lucide-react';
import { LeadRegistration, PlatformType, BatchOption } from '../types';

interface LeadFormProps {
  selectedPlatform: PlatformType;
  onPlatformChange: (p: PlatformType) => void;
}

export default function LeadForm({ selectedPlatform, onPlatformChange }: LeadFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessCategory, setBusinessCategory] = useState('Fashion & Apparel');
  const [experience, setExperience] = useState('new'); // new, existing, agency
  const [selectedBatch, setSelectedBatch] = useState('batch-weekend');

  const [submissions, setSubmissions] = useState<LeadRegistration[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [assignedCode, setAssignedCode] = useState('');
  const [lastSubmittedLead, setLastSubmittedLead] = useState<LeadRegistration | null>(null);

  const batches: BatchOption[] = [
    { id: 'batch-weekend', name: 'Weekend Elite Accelerator', time: 'Sat & Sun (4:00 PM - 6:30 PM)', seatsLeft: 4, badge: 'Filling Fast 🔥' },
    { id: 'batch-weekday', name: 'Weekday Advanced Boot Camp', time: 'Tue & Thu (8:00 PM - 10:00 PM)', seatsLeft: 7, badge: 'Popular ⭐' },
    { id: 'batch-1on1', name: 'Personal 1-on-1 VIP Strategy', time: 'Flexible Hours (Curated Slots)', seatsLeft: 2, badge: 'Premium 👑' }
  ];

  // Load submissions from localStorage on mount, seeding with realistic mock signups for social proof
  useEffect(() => {
    const stored = localStorage.getItem('sellersxpert_leads');
    if (stored) {
      setSubmissions(JSON.parse(stored));
    } else {
      const mockSeeds: LeadRegistration[] = [
        {
          id: 'lead-1',
          name: 'Rajesh Verma',
          email: 'rajesh.verma@rccrafts.in',
          phone: '+91 98765 43210',
          businessCategory: 'Home & Kitchen Crafts',
          platform: 'amazon',
          selectedBatch: 'Weekend Elite Accelerator',
          timestamp: new Date(Date.now() - 3600000 * 2).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'lead-2',
          name: 'Priya Sharma',
          email: 'priya@voguethreads.com',
          phone: '+91 91234 56789',
          businessCategory: 'Fashion & Apparel',
          platform: 'myntra',
          selectedBatch: 'Personal 1-on-1 VIP Strategy',
          timestamp: new Date(Date.now() - 3600000 * 4).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'lead-3',
          name: 'Amit Patel',
          email: 'amit.patel@quickmart.co',
          phone: '+91 88776 55443',
          businessCategory: 'FMCG & Groceries',
          platform: 'blinkit',
          selectedBatch: 'Weekday Advanced Boot Camp',
          timestamp: new Date(Date.now() - 3600000 * 5).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      localStorage.setItem('sellersxpert_leads', JSON.stringify(mockSeeds));
      setSubmissions(mockSeeds);
    }
  }, []);

  const getWhatsAppUrl = (lead: LeadRegistration | null, code: string) => {
    if (!lead) return 'https://wa.me/919024293914';
    
    const formattedMsg = `Hello SellersXpert! 🚀\n\nI have filled out the application form for the scaling masterclass. Here are my registration details:\n\n👤 Name: ${lead.name}\n📧 Email: ${lead.email}\n📞 WhatsApp: ${lead.phone}\n💼 Category: ${lead.businessCategory}\n🎯 Channel: ${lead.platform.toUpperCase()}\n📅 Selected Batch: ${lead.selectedBatch}\n🔑 Voucher ID: ${code}\n\nPlease confirm my elite consultation session. Thank you!`;
    
    return `https://wa.me/919024293914?text=${encodeURIComponent(formattedMsg)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Simple validation checks
    if (!name.trim()) return setFormError('Please enter your full name.');
    if (!email.trim() || !email.includes('@')) return setFormError('Please enter a valid e-mail address.');
    if (!phone.trim() || phone.length < 10) return setFormError('Please enter a valid 10-digit WhatsApp number.');

    const chosenBatchName = batches.find(b => b.id === selectedBatch)?.name || 'Weekend Elite Accelerator';

    const newLead: LeadRegistration = {
      id: `lead-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      businessCategory,
      platform: selectedPlatform,
      selectedBatch: chosenBatchName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newLead, ...submissions];
    localStorage.setItem('sellersxpert_leads', JSON.stringify(updated));
    setSubmissions(updated);

    // Generate a unique enrollment voucher code
    const randomVoucher = `SXP-${Math.floor(100000 + Math.random() * 900000)}`;
    setAssignedCode(randomVoucher);
    setLastSubmittedLead(newLead);
    setIsSuccess(true);

    // Formulate message and attempt to open WhatsApp in a new tab instantly
    const formattedMsg = `Hello SellersXpert! 🚀\n\nI have filled out the application form for the scaling masterclass. Here are my registration details:\n\n👤 Name: ${newLead.name}\n📧 Email: ${newLead.email}\n📞 WhatsApp: ${newLead.phone}\n💼 Category: ${newLead.businessCategory}\n🎯 Channel: ${newLead.platform.toUpperCase()}\n📅 Selected Batch: ${newLead.selectedBatch}\n🔑 Voucher ID: ${randomVoucher}\n\nPlease confirm my elite consultation session. Thank you!`;
    const whatsappUrl = `https://wa.me/919024293914?text=${encodeURIComponent(formattedMsg)}`;

    try {
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      console.log('Popup blocked, using manual click fallback instead', err);
    }

    // Clean fields
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <div id="enrollment-form-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Block: The Interactive Form (7 Columns) */}
      <div className="lg:col-span-7 bg-white border-4 border-black rounded-3xl p-6 md:p-8 shadow-neo-lg relative">
        <div className="absolute -top-3 right-6 bg-red-400 text-black border-2 border-black px-2.5 py-1 rounded-xl text-xs font-mono font-bold shadow-neo-sm flex items-center gap-1.5">
          <Flame size={12} className="animate-pulse" />
          <span>Seats remaining: 13 today!</span>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-stone-900 leading-tight">Apply for SellersXpert Classes</h3>
          <p className="font-doodle text-amber-600 text-sm mt-1 font-bold">
            "Get immediate B2B counselor callbacks within 15 minutes"
          </p>
        </div>

        {/* Success Modal Block */}
        <AnimatePresence>
          {isSuccess ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="p-6 bg-emerald-50 border-4 border-black rounded-2xl text-center space-y-4 relative overflow-hidden shadow-neo"
            >
              <div className="absolute top-2 right-2 text-stone-300 pointer-events-none">
                <Sparkles size={48} className="animate-spin opacity-20" />
              </div>

              <div className="w-16 h-16 bg-emerald-100 border-2 border-black rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-neo-sm">
                <CheckCircle size={32} />
              </div>

              <div className="space-y-1">
                <h4 className="text-2xl font-black text-emerald-900">Application Registered!</h4>
                <p className="text-stone-600 text-xs font-mono">
                  Your SellersXpert consultation slot is secured.
                </p>
              </div>

              {/* Unique Voucher card */}
              <div className="bg-white border-2 border-dashed border-black p-4 rounded-xl shadow-neo-sm max-w-sm mx-auto">
                <div className="text-[10px] font-mono uppercase text-stone-400">Masterclass Voucher ID</div>
                <div className="text-xl font-black tracking-wider text-stone-900 font-mono mt-1">{assignedCode}</div>
                <div className="text-[11px] text-stone-500 font-sans mt-1.5 bg-yellow-100 py-1 px-2 rounded border border-yellow-200">
                  🎁 Bonus: Free ₹4,999 Listing SEO audit template included!
                </div>
              </div>

              <p className="text-stone-700 text-sm leading-relaxed max-w-md mx-auto font-medium">
                To activate your seat instantly and receive your free ₹4,999 Listing SEO audit, please send your application code via WhatsApp to our enrollment helpline <span className="font-bold underline text-stone-900">+91-9024293914</span>!
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <a
                  href={getWhatsAppUrl(lastSubmittedLead, assignedCode)}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-green-600 hover:bg-green-500 hover:scale-[1.02] active:scale-95 border-2 border-black rounded-xl text-white font-extrabold text-xs shadow-neo-sm flex items-center justify-center gap-1.5 transition-all"
                >
                  <Phone size={14} />
                  <span>💬 Confirm Details on WhatsApp</span>
                </a>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-3 bg-stone-100 hover:bg-stone-200 border-2 border-black rounded-xl text-stone-800 font-bold text-xs shadow-neo-sm"
                >
                  Register Another Account
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Form Validation Alert Box */}
              {formError && (
                <motion.div
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="p-3 bg-red-50 border-2 border-black text-red-800 text-xs rounded-xl font-mono flex items-center gap-2"
                >
                  <span className="font-extrabold">Error:</span> {formError}
                </motion.div>
              )}

              {/* Row 1: Student Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                    Seller Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                    <input
                      type="text"
                      placeholder="e.g. Amit Patel"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border-2 border-black rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 bg-stone-50 shadow-neo-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                    Business Email ID
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                    <input
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border-2 border-black rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 bg-stone-50 shadow-neo-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: WhatsApp Phone & Business category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                    WhatsApp Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border-2 border-black rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 bg-stone-50 shadow-neo-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                    Your Business Category
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                    <select
                      value={businessCategory}
                      onChange={(e) => setBusinessCategory(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border-2 border-black rounded-xl text-sm bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-900 shadow-neo-sm appearance-none cursor-pointer"
                    >
                      <option>Fashion & Apparel</option>
                      <option>FMCG, Food & Groceries</option>
                      <option>Home & Kitchen Crafts</option>
                      <option>Beauty & Personal Care</option>
                      <option>Electronics & Gadgets</option>
                      <option>Starting a brand from scratch</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Target Channel & Experience level */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                    Target Selling Channel
                  </label>
                  <select
                    value={selectedPlatform}
                    onChange={(e) => onPlatformChange(e.target.value as PlatformType)}
                    className="w-full px-4 py-2.5 border-2 border-black rounded-xl text-sm bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-900 shadow-neo-sm cursor-pointer"
                  >
                    <option value="amazon">Amazon Prime Mastery</option>
                    <option value="flipkart">Flipkart Assured Hub</option>
                    <option value="myntra">Myntra Fashion Catalog</option>
                    <option value="blinkit">Blinkit 10-Min Delivery</option>
                    <option value="quick-commerce">Zepto & Blinkit Hubs</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                    Selling Experience Level
                  </label>
                  <div className="flex gap-2">
                    {[
                      { id: 'new', label: 'Beginner' },
                      { id: 'existing', label: 'Active Seller' },
                      { id: 'agency', label: 'Consultant' }
                    ].map((exp) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => setExperience(exp.id)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border-2 border-black transition-all cursor-pointer ${
                          experience === exp.id
                            ? 'bg-black text-white shadow-neo-sm'
                            : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {exp.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 4: Select Your Batch Option */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                  Select Masterclass Batch Slot
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {batches.map((batch) => (
                    <div
                      key={batch.id}
                      onClick={() => setSelectedBatch(batch.id)}
                      className={`p-3 rounded-xl border-2 border-black cursor-pointer transition-all relative flex flex-col justify-between ${
                        selectedBatch === batch.id
                          ? 'bg-amber-100 border-stone-900 shadow-neo-sm translate-y-[-1px]'
                          : 'bg-white hover:bg-stone-50 border-black/40'
                      }`}
                    >
                      {/* Batch header badge */}
                      <span className="absolute top-1 right-1 text-[8px] font-mono bg-stone-950 text-amber-300 font-bold px-1 py-0.5 rounded">
                        {batch.badge}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold pr-8 leading-snug">{batch.name}</div>
                        <div className="text-[10px] text-stone-500 font-mono mt-1">{batch.time}</div>
                      </div>
                      <div className="text-[10px] font-mono mt-2 pt-1 border-t border-dashed border-black/10 text-stone-600">
                        Seats Left: <span className="font-bold text-stone-900">{batch.seatsLeft} vacancies</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Form Submission Button */}
              <button
                type="submit"
                className="w-full py-3 bg-stone-950 hover:bg-stone-900 text-white font-extrabold text-sm rounded-xl border-2 border-black shadow-neo hover:shadow-neo-lg transition-all active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <Send size={15} />
                <span>Submit Masterclass Enrollment</span>
                <ChevronRight size={14} />
              </button>
            </form>
          )}
        </AnimatePresence>
      </div>

      {/* Right Block: Live Enrolled Seats Social Proof (5 Columns) */}
      <div className="lg:col-span-5 bg-stone-50 border-4 border-black rounded-3xl p-6 shadow-neo-lg flex flex-col h-full">
        
        <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-stone-800" />
            <span className="font-mono text-xs uppercase tracking-wide font-extrabold text-stone-800">
              Who is enrolling today
            </span>
          </div>
          <span className="bg-red-500 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full animate-pulse">
            LIVE SEATS
          </span>
        </div>

        {/* Counter Widget */}
        <div className="bg-white border-2 border-black rounded-xl p-4 mb-4 text-center shadow-neo-sm relative overflow-hidden">
          <div className="text-3xl font-black text-stone-900 font-mono flex items-center justify-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span>894 / 1000</span>
          </div>
          <p className="text-stone-500 text-[11px] font-mono uppercase mt-1">
            Total Sellers Certified This Quarter
          </p>
        </div>

        {/* Dynamic submissions feed list */}
        <div className="flex-1 space-y-3 max-h-[350px] overflow-y-auto pr-1">
          {submissions.map((lead, idx) => (
            <motion.div
              key={lead.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border-2 border-black p-3 rounded-xl shadow-neo-sm relative"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-stone-900 text-xs flex items-center gap-1.5">
                    {lead.name}
                    <span className="text-[9px] bg-amber-200 text-amber-900 font-mono font-black px-1.5 py-0.5 rounded scale-90">
                      Verified
                    </span>
                  </h4>
                  <div className="text-[10px] text-stone-500 font-mono mt-0.5">
                    {lead.businessCategory}
                  </div>
                </div>
                <span className="text-[9px] text-stone-400 font-mono">
                  {lead.timestamp}
                </span>
              </div>

              {/* Chosen Platform Badge inside list */}
              <div className="mt-2 pt-2 border-t border-dashed border-black/10 flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1">
                  <span className="text-stone-500 font-mono">Enrolled:</span>
                  <span className="font-black capitalize text-stone-800">{lead.platform}</span>
                </div>
                <span className="font-mono text-stone-400 italic font-bold">
                  {lead.selectedBatch}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom micro benefit tagline */}
        <div className="mt-4 pt-3 border-t border-black/10 bg-yellow-50 p-2.5 rounded-xl border border-yellow-200 text-center text-[11px] text-stone-600 leading-relaxed font-mono">
          🚨 Certification includes verified direct partnership references to top account manager agencies in Delhi-NCR, Mumbai, and Bengaluru.
        </div>

      </div>

    </div>
  );
}
