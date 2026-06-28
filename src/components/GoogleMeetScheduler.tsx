import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Video, User, Check, Send, Sparkles, Copy, ExternalLink, RefreshCw } from 'lucide-react';

interface Consultant {
  id: string;
  name: string;
  role: string;
  platforms: string[];
  avatarBg: string;
  bio: string;
}

export default function GoogleMeetScheduler() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [selectedConsultant, setSelectedConsultant] = useState<string>('rajat');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [brandName, setBrandName] = useState('');
  const [error, setError] = useState('');
  const [isBooked, setIsBooked] = useState(false);
  const [meetingCode, setMeetingCode] = useState('');
  const [copied, setCopied] = useState(false);

  // Get next 7 days dynamically so the scheduler is always fresh
  const getNextDays = () => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Start from tomorrow
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        dateStr: `${weekdays[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`,
        dayName: weekdays[d.getDay()],
        dayNum: d.getDate(),
        monthName: months[d.getMonth()]
      });
    }
    return days;
  };

  const nextDays = getNextDays();

  const consultants: Consultant[] = [
    {
      id: 'rajat',
      name: 'Rajat Verma',
      role: 'Founding Scale Mentor',
      platforms: ['Amazon FBA', 'Flipkart Assured'],
      avatarBg: 'bg-vibrant-yellow text-stone-900',
      bio: 'Scaled 3 brands to ₹45Cr+ revenue. Direct algorithm hacker.'
    },
    {
      id: 'priya',
      name: 'Priya Sharma',
      role: 'D2C Cataloging Director',
      platforms: ['Myntra Fashion', 'Brand Styling'],
      avatarBg: 'bg-vibrant-coral text-white',
      bio: 'Ex-Myntra catalog lead. High-margin listing design expert.'
    },
    {
      id: 'amit',
      name: 'Amit Patel',
      role: 'Quick-Commerce Specialist',
      platforms: ['Blinkit', 'Zepto & Instamart'],
      avatarBg: 'bg-vibrant-blue text-white',
      bio: 'Fulfillment & local dark-store micro-distribution specialist.'
    }
  ];

  const timeSlots = [
    '11:00 AM - 11:45 AM',
    '02:00 PM - 02:45 PM',
    '04:30 PM - 05:15 PM',
    '07:00 PM - 07:45 PM'
  ];

  const handleCopyLink = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeConsultant = consultants.find(c => c.id === selectedConsultant) || consultants[0];

  const getWhatsAppBookingUrl = (meetLink: string, code: string) => {
    const formattedMsg = `Hi SellersXpert! 🚀\n\nI have successfully scheduled a 1:1 Google Meet consultation class.\n\n👤 Participant: ${name}\n📞 WhatsApp: ${phone}\n💼 Brand: ${brandName || 'In Launch Phase'}\n📅 Date: ${selectedDate}\n⏰ Time: ${selectedTimeSlot}\n🎓 Mentor: ${activeConsultant.name} (${activeConsultant.role})\n🔑 Appointment ID: ${code}\n\n💻 Google Meet Link:\n${meetLink}\n\nPlease confirm this meeting inside Google Calendar. Thank you!`;
    return `https://wa.me/919024293914?text=${encodeURIComponent(formattedMsg)}`;
  };

  const handleBookMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedDate) {
      setError('Please select a preferred date for your 1:1 consultation.');
      return;
    }
    if (!selectedTimeSlot) {
      setError('Please choose a comfortable afternoon or evening time slot.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your full name to generate the calendar invite.');
      return;
    }
    if (!phone.trim() || phone.length < 8) {
      setError('Please enter a valid WhatsApp contact number.');
      return;
    }

    // Generate custom unique meet code e.g. sxp-meet-xyz
    const randomChars = () => Math.random().toString(36).substring(2, 6);
    const generatedMeetCode = `sxp-${randomChars()}-${randomChars()}`;
    setMeetingCode(generatedMeetCode);
    setIsBooked(true);

    // Open WhatsApp in new tab instantly with the template message
    const mockMeetLink = `https://meet.google.com/${generatedMeetCode}`;
    const whatsappUrl = getWhatsAppBookingUrl(mockMeetLink, `SXP-1to1-${Math.floor(1000 + Math.random() * 9000)}`);
    
    try {
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      console.log('WhatsApp popup blocked, fallback button available.', err);
    }
  };

  const resetScheduler = () => {
    setIsBooked(false);
    setName('');
    setPhone('');
    setBrandName('');
    setSelectedDate('');
    setSelectedTimeSlot('');
    setError('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-vibrant-bg border-4 border-black rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-neo-blue relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full border-2 border-black font-mono text-[10px] font-bold text-stone-700 shadow-neo-sm flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
        Google Meet Active Hub
      </div>

      <AnimatePresence mode="wait">
        {!isBooked ? (
          <motion.div
            key="scheduler-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header info */}
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-stone-900 flex items-center gap-2">
                <Video className="text-vibrant-coral shrink-0" size={28} />
                <span>Schedule Your Elite 1:1 Class Session</span>
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed max-w-2xl">
                Get absolute clarity over your pricing model, listing optimization, and launch blueprint. Book a live <span className="font-bold underline decoration-vibrant-coral">Google Meet video call</span> with our top brand accelerators.
              </p>
            </div>

            <form onSubmit={handleBookMeeting} className="space-y-6">
              {/* Step 1: Select Date */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-vibrant-yellow border border-black flex items-center justify-center text-[10px] font-black">1</span>
                  Select Preferred Date
                </label>
                
                {/* Horizontal Date strip */}
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {nextDays.map((day) => {
                    const isSelected = selectedDate === day.dateStr;
                    return (
                      <button
                        key={day.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(day.dateStr)}
                        className={`p-2.5 rounded-xl border-2 border-black flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-vibrant-coral text-white shadow-neo-sm -translate-y-0.5'
                            : 'bg-white text-stone-800 hover:bg-stone-50'
                        }`}
                      >
                        <span className="text-[10px] uppercase font-mono tracking-wider opacity-85">{day.dayName}</span>
                        <span className="text-lg font-black">{day.dayNum}</span>
                        <span className="text-[9px] uppercase font-bold tracking-tight">{day.monthName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Choose Expert Mentor */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-vibrant-coral border border-black flex items-center justify-center text-[10px] font-black text-white">2</span>
                  Choose Your Mentor Match
                </label>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {consultants.map((mentor) => {
                    const isSelected = selectedConsultant === mentor.id;
                    return (
                      <button
                        key={mentor.id}
                        type="button"
                        onClick={() => setSelectedConsultant(mentor.id)}
                        className={`p-4 rounded-xl border-2 border-black text-left flex flex-col justify-between transition-all relative ${
                          isSelected
                            ? 'bg-stone-900 text-white shadow-neo-sm'
                            : 'bg-white text-stone-800 hover:bg-stone-50'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-3 right-3 bg-vibrant-coral w-5 h-5 rounded-full border border-black flex items-center justify-center">
                            <Check size={10} className="text-white stroke-[4]" />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-8 h-8 rounded-lg border border-black font-black text-xs flex items-center justify-center shadow-neo-sm shrink-0 ${mentor.avatarBg}`}>
                              {mentor.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <h4 className="font-extrabold text-xs">{mentor.name}</h4>
                              <p className={`text-[10px] ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>{mentor.role}</p>
                            </div>
                          </div>
                          <p className={`text-[11px] leading-relaxed mb-3 ${isSelected ? 'text-stone-300' : 'text-stone-600'}`}>
                            "{mentor.bio}"
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1 pt-1 border-t border-dashed border-stone-500/20">
                          {mentor.platforms.map(p => (
                            <span key={p} className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                              isSelected ? 'bg-stone-800 border-stone-700 text-stone-300' : 'bg-stone-100 border-stone-200 text-stone-600'
                            }`}>
                              {p}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Choose Time Slot */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-vibrant-blue border border-black flex items-center justify-center text-[10px] font-black text-white">3</span>
                  Choose Available Slot
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedTimeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`py-2 px-3 rounded-xl border-2 border-black text-center font-mono text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-vibrant-blue text-white shadow-neo-sm -translate-y-0.5'
                            : 'bg-white text-stone-800 hover:bg-stone-50'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Participant Info */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-stone-900 border border-black flex items-center justify-center text-[10px] font-black text-white">4</span>
                  Enter Booking Details
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-stone-600 block">Your Name *</span>
                    <input
                      type="text"
                      placeholder="e.g. Amit Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border-2 border-black rounded-xl text-stone-950 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-vibrant-coral placeholder:text-stone-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-stone-600 block">WhatsApp Number *</span>
                    <input
                      type="tel"
                      placeholder="e.g. +91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-white border-2 border-black rounded-xl text-stone-950 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-vibrant-coral placeholder:text-stone-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-stone-600 block">E-commerce Brand Name (Optional)</span>
                    <input
                      type="text"
                      placeholder="e.g. RC Crafts"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border-2 border-black rounded-xl text-stone-950 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-vibrant-coral placeholder:text-stone-400"
                    />
                  </div>
                </div>
              </div>

              {/* Error warning */}
              {error && (
                <div className="p-3 bg-red-100 border-2 border-black rounded-xl text-xs font-bold text-red-700">
                  ⚠️ {error}
                </div>
              )}

              {/* Call-to-Action Submit */}
              <button
                type="submit"
                className="w-full py-4 bg-vibrant-coral hover:bg-red-500 hover:scale-[1.01] active:translate-y-0.5 border-2 border-black rounded-2xl text-white font-extrabold text-sm shadow-neo flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Calendar size={16} />
                <span>Create Google Meet Class & Launch Session</span>
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-ticket"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center space-y-6 text-center py-4"
          >
            {/* Celebration Icon */}
            <div className="w-16 h-16 bg-green-100 border-4 border-black rounded-2xl flex items-center justify-center shadow-neo text-green-600 relative">
              <Check size={36} className="stroke-[3]" />
              <div className="absolute -top-1 -right-1 bg-vibrant-yellow border-2 border-black rounded-full p-1 text-stone-950">
                <Sparkles size={10} />
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="text-2xl font-black text-stone-900">1:1 Consultation Class Booked!</h4>
              <p className="text-stone-600 text-xs max-w-md mx-auto">
                We have generated a high-priority video meeting room inside Google Meet calendar space.
              </p>
            </div>

            {/* Neo-brutalist Google Meet Ticket */}
            <div className="w-full max-w-md bg-white border-4 border-black rounded-2xl overflow-hidden shadow-neo text-left">
              <div className="bg-stone-900 p-4 text-white flex items-center justify-between border-b-4 border-black">
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-md bg-vibrant-coral border border-white flex items-center justify-center">
                    <Video size={12} className="text-white" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest font-extrabold text-stone-200">Google Meet Invitation</span>
                </div>
                <span className="font-mono text-[9px] bg-green-500 text-black font-extrabold px-1.5 py-0.5 rounded border border-black uppercase">CONFIRMED</span>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4 border-b border-dashed border-stone-200 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-stone-400 block font-bold">Scheduled Mentor</span>
                    <span className="text-xs font-black text-stone-900 flex items-center gap-1">
                      <User size={12} className="text-vibrant-coral" />
                      {activeConsultant.name}
                    </span>
                    <span className="text-[9px] text-stone-500 block font-bold leading-none">{activeConsultant.role}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-stone-400 block font-bold">Class Participant</span>
                    <span className="text-xs font-black text-stone-900">{name}</span>
                    <span className="text-[9px] text-stone-500 block font-bold leading-none">{brandName || 'Brand Launch Phase'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-stone-400 block font-bold">Date</span>
                    <span className="text-xs font-black text-stone-900 flex items-center gap-1">
                      <Calendar size={12} className="text-vibrant-yellow" />
                      {selectedDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-stone-400 block font-bold">Time Slot (IST)</span>
                    <span className="text-xs font-black text-stone-900 flex items-center gap-1">
                      <Clock size={12} className="text-vibrant-blue" />
                      {selectedTimeSlot}
                    </span>
                  </div>
                </div>

                {/* Google Meet Link Widget */}
                <div className="mt-2 bg-stone-50 p-3 rounded-xl border-2 border-black flex items-center justify-between">
                  <div className="overflow-hidden mr-2">
                    <span className="text-[9px] font-mono text-stone-400 block">MEETING URL</span>
                    <span className="text-xs font-mono font-bold text-stone-800 block truncate">
                      meet.google.com/{meetingCode}
                    </span>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => handleCopyLink(`https://meet.google.com/${meetingCode}`)}
                      className="p-1.5 bg-white border border-black hover:bg-stone-100 active:bg-stone-200 rounded-lg text-stone-700 transition-all shadow-neo-sm text-xs flex items-center gap-1 font-bold"
                      title="Copy URL"
                    >
                      {copied ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href={`https://meet.google.com/${meetingCode}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 bg-vibrant-blue text-white border border-black hover:bg-blue-600 rounded-lg transition-all shadow-neo-sm text-xs flex items-center gap-1 font-bold"
                    >
                      <ExternalLink size={12} />
                      <span>Join</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Double CTA on Success Page */}
            <div className="w-full max-w-md flex flex-col gap-3 pt-2">
              <a
                href={getWhatsAppBookingUrl(`https://meet.google.com/${meetingCode}`, `SXP-1to1-${Math.floor(1000 + Math.random() * 9000)}`)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-green-600 hover:bg-green-500 hover:scale-[1.01] active:translate-y-0.5 border-2 border-black rounded-xl text-white font-black text-xs shadow-neo-sm flex items-center justify-center gap-1.5 transition-all"
              >
                <Send size={14} />
                <span>Confirm Instantly via VIP WhatsApp helpline</span>
              </a>
              
              <button
                onClick={resetScheduler}
                className="w-full py-3 bg-stone-100 hover:bg-stone-200 border-2 border-black rounded-xl text-stone-800 font-bold text-xs shadow-neo-sm transition-all flex items-center justify-center gap-1.5"
              >
                <RefreshCw size={12} />
                <span>Schedule Another Appointment Slot</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
