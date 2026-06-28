import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, FastForward } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function VideoLoopAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0); // Current time in ms (0 to 2000)
  const [speed, setSpeed] = useState<1 | 0.5 | 2>(1);
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Keep track of the last played sound timestamp to avoid repeating
  const lastSoundTriggerRef = useRef<string>('');

  // Setup 8-bit synth sound effects corresponding to our 2s loop events
  const playSynthSound = (frequency: number, type: OscillatorType, duration: number) => {
    if (isMuted) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      // Simple 8-bit envelope
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context might be restricted before interaction
    }
  };

  // Run the loop timer (0 to 2000 ms)
  useEffect(() => {
    if (!isPlaying) return;

    let lastTime = performance.now();
    let animationFrameId: number;

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      setTime((prevTime) => {
        const nextTime = prevTime + delta * speed;
        if (nextTime >= 2000) {
          // Loop restart triggers
          return nextTime % 2000;
        }
        return nextTime;
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, speed]);

  // Audio trigger sync based on animation milestones
  useEffect(() => {
    const currentSecond = Math.floor(time / 100) * 100; // Snap to nearest 100ms
    
    if (currentSecond === 0 && lastSoundTriggerRef.current !== 'amazon') {
      lastSoundTriggerRef.current = 'amazon';
      // High-pitched bounce chime
      playSynthSound(587.33, 'sine', 0.15); // D5
    } else if (currentSecond === 500 && lastSoundTriggerRef.current !== 'blinkit') {
      lastSoundTriggerRef.current = 'blinkit';
      // Low-to-high zoom wave
      playSynthSound(293.66, 'triangle', 0.2); // D4
      setTimeout(() => playSynthSound(440, 'triangle', 0.1), 80); // A4
    } else if (currentSecond === 1000 && lastSoundTriggerRef.current !== 'myntra') {
      lastSoundTriggerRef.current = 'myntra';
      // Sparkling fashion bell sound
      playSynthSound(880, 'sine', 0.3); // A5
    } else if (currentSecond === 1500 && lastSoundTriggerRef.current !== 'success') {
      lastSoundTriggerRef.current = 'success';
      // Double victory chime
      playSynthSound(523.25, 'square', 0.1); // C5
      setTimeout(() => playSynthSound(659.25, 'square', 0.25), 100); // E5
    }
  }, [time]);

  const handleRestart = () => {
    setTime(0);
    setIsPlaying(true);
    playSynthSound(440, 'sine', 0.1);
  };

  const getActivePhase = () => {
    if (time >= 0 && time < 500) return 'amazon';
    if (time >= 500 && time < 1000) return 'blinkit';
    if (time >= 1000 && time < 1500) return 'myntra';
    return 'success';
  };

  const activePhase = getActivePhase();

  // Procedural values for high doodle animations
  const progressPercent = (time / 2000) * 100;

  return (
    <div id="video-animation-root" className="w-full max-w-xl mx-auto">
      {/* Visual Header Note */}
      <div className="flex justify-between items-center mb-3">
        <span className="font-mono text-xs text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Live 2.00s Micro Video Loop
        </span>
        <span className="font-mono text-xs bg-stone-200/80 px-2 py-0.5 rounded border border-stone-300">
          {(time / 1000).toFixed(2)}s / 2.00s
        </span>
      </div>

      {/* Retro 3D TV Container */}
      <div className="relative bg-amber-50 border-4 border-black rounded-3xl p-4 shadow-neo-lg overflow-hidden flex flex-col">
        {/* Wood Texture Side Grips & Antenna doodles */}
        <div className="absolute top-2 right-4 flex gap-1 pointer-events-none opacity-40">
          <div className="w-1 h-3 bg-black rounded" />
          <div className="w-1 h-4 bg-black rounded" />
          <div className="w-1 h-3 bg-black rounded" />
        </div>

        {/* The Screen Bezel */}
        <div className="relative bg-neutral-900 border-4 border-black rounded-2xl p-3 shadow-inner min-h-[280px] md:min-h-[320px] flex flex-col justify-between overflow-hidden">
          {/* Scanline Effect Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] pointer-events-none z-10 opacity-70" />
          
          {/* Active Platform Pill Overlay */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
            <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-full border-2 border-black tracking-wider transition-all shadow-neo-sm ${
              activePhase === 'amazon' ? 'bg-[#ff9900] text-black' :
              activePhase === 'blinkit' ? 'bg-[#f7cb15] text-black' :
              activePhase === 'myntra' ? 'bg-[#ff3f6c] text-white' :
              'bg-emerald-400 text-black animate-bounce'
            }`}>
              {activePhase === 'amazon' ? '🛒 Phase 1: Amazon Masterclass' :
               activePhase === 'blinkit' ? '⚡ Phase 2: Quick-Commerce Pro' :
               activePhase === 'myntra' ? '👗 Phase 3: Myntra Fashion Elite' :
               '🏆 Phase 4: SellersXpert Boost'}
            </span>
          </div>

          {/* SVG Vector Animation Board */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-neutral-950 rounded-lg">
            {/* Ambient Background Glow based on active state */}
            <div className={`absolute inset-0 blur-3xl opacity-20 transition-all duration-300 ${
              activePhase === 'amazon' ? 'bg-amber-500' :
              activePhase === 'blinkit' ? 'bg-yellow-400' :
              activePhase === 'myntra' ? 'bg-pink-500' :
              'bg-emerald-500'
            }`} />

            {/* Stage content based on timeline */}
            <svg viewBox="0 0 400 300" className="w-full h-full max-h-[240px] z-10 select-none">
              {/* Desk Surface Baseline */}
              <line x1="0" y1="245" x2="400" y2="245" stroke="#333333" strokeWidth="2.5" />
              <line x1="200" y1="0" x2="200" y2="300" stroke="#1f1f1f" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />

              {/* Computer Screen Glass Background (Framed from x=95 to 305, y=75 to 195) */}
              <rect x="95" y="75" width="210" height="120" rx="4" fill="#0c0a09" stroke="none" />

              {/* Computer Monitor Stand & Base */}
              <path d="M 180,195 L 220,195 L 230,240 L 170,240 Z" fill="#292524" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
              <ellipse cx="200" cy="240" rx="35" ry="6" fill="#1c1917" stroke="#000000" strokeWidth="3" />

              {/* Keyboard in front */}
              <polygon points="140,244 260,244 270,256 130,256" fill="#e7e5e4" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
              <line x1="145" y1="248" x2="255" y2="248" stroke="#78716c" strokeWidth="1.5" />
              <line x1="140" y1="252" x2="260" y2="252" stroke="#78716c" strokeWidth="1.5" />

              {/* STAGE 1: AMAZON (0ms - 500ms) */}
              {activePhase === 'amazon' && (
                <g>
                  {/* Outer burst circles inside screen */}
                  <circle cx="200" cy="135" r={(time % 500) * 0.12} fill="none" stroke="#ff9900" strokeWidth="1.5" strokeDasharray="3,3" opacity={1 - (time % 500) / 500} />
                  
                  {/* Floating Stars */}
                  <g transform={`translate(130, 100) rotate(${(time * 0.3)})`}>
                    <path d="M 0,-8 L 2,-2 L 8,-2 L 3,1 L 5,7 L 0,4 L -5,7 L -3,1 L -8,-2 L -2,-2 Z" fill="#ffd700" stroke="#000000" strokeWidth="1.5" />
                  </g>
                  <g transform={`translate(270, 110) rotate(${-(time * 0.2)})`}>
                    <path d="M 0,-6 L 2,-2 L 6,-2 L 3,1 L 4,5 L 0,3 L -4,5 L -3,1 L -6,-2 L -2,-2 Z" fill="#ffd700" stroke="#000000" strokeWidth="1" />
                  </g>

                  {/* Amazon Box Jump (Baseline y=175 fits inside 195 screen floor) */}
                  <g transform={`translate(200, ${175 - Math.abs(Math.sin((time / 500) * Math.PI) * 55)}) scale(${1 + Math.sin((time / 500) * Math.PI * 2) * 0.15}, ${1 - Math.sin((time / 500) * Math.PI * 2) * 0.15})`}>
                    {/* Shadow underneath */}
                    <ellipse cx="0" cy="18" rx="20" ry="4" fill="#000" opacity="0.4" />
                    
                    {/* Box cube */}
                    <polygon points="-20,-4 0,-14 20,-4 0,6" fill="#e47911" stroke="#000000" strokeWidth="2.5" />
                    <polygon points="-20,-4 0,6 0,26 -20,16" fill="#c46400" stroke="#000000" strokeWidth="2.5" />
                    <polygon points="20,-4 0,6 0,26 20,16" fill="#b05400" stroke="#000000" strokeWidth="2.5" />

                    {/* Cute smiley smile line on box side */}
                    <path d="M -9,10 Q 0,18 9,10" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <circle cx="-6" cy="6" r="2" fill="#000" />
                    <circle cx="6" cy="6" r="2" fill="#000" />

                    {/* Amazon curve arrow under the smile */}
                    <path d="M -8,18 Q 0,23 8,18 L 5,16" stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </g>

                  {/* Dynamic upward metrics text (Floating as HUD above monitor) */}
                  <g transform="translate(200, 50)">
                    <text x="0" y="0" fill="#ff9900" fontSize="15" fontWeight="bold" textAnchor="middle" className="font-sans">
                      AMAZON ALGORITHMS
                    </text>
                    <text x="0" y="18" fill="#ffffff" fontSize="10" textAnchor="middle" className="font-mono opacity-80">
                      Listing Optimization • FBA Launch
                    </text>
                  </g>
                </g>
              )}

              {/* STAGE 2: BLINKIT & FLIPKART (500ms - 1000ms) */}
              {activePhase === 'blinkit' && (
                <g>
                  {/* Motion Speed Lines inside screen */}
                  <line x1="110" y1="120" x2="160" y2="120" stroke="#f7cb15" strokeWidth="2" strokeDasharray="5,10" opacity="0.6" />
                  <line x1="140" y1="150" x2="210" y2="150" stroke="#2874f0" strokeWidth="3" strokeDasharray="8,8" opacity="0.5" />
                  <line x1="110" y1="170" x2="150" y2="170" stroke="#f7cb15" strokeWidth="1.5" strokeDasharray="3,5" opacity="0.4" />

                  {/* Flipkart/Blinkit High Speed Scooter (Driving across the desktop, passing behind/under bezel) */}
                  <g transform={`translate(${50 + ((time - 500) / 500) * 300}, 180)`}>
                    {/* Exhaust puffs */}
                    <circle cx="-35" cy="4" r={4 + Math.sin(time * 0.1) * 2} fill="#ffffff" opacity="0.3" />
                    <circle cx="-45" cy="6" r="2.5" fill="#ffffff" opacity="0.15" />

                    {/* Scooter Chassis */}
                    <rect x="-25" y="-10" width="45" height="14" rx="5" fill="#f7cb15" stroke="#000" strokeWidth="2.5" />
                    {/* Accent delivery bag */}
                    <rect x="-22" y="-26" width="18" height="18" rx="3" fill="#2874f0" stroke="#000" strokeWidth="2.5" />
                    <path d="M -13,-26 L -13,-8" stroke="#ffffff" strokeWidth="1.5" />
                    <path d="M -22,-17 L -4,-17" stroke="#ffffff" strokeWidth="1.5" />
                    
                    {/* Scooter Head Shield */}
                    <path d="M 14,-20 L 9,0 L 20,-10 Z" fill="#f7cb15" stroke="#000" strokeWidth="2.5" />
                    {/* Wheel arches */}
                    <path d="M -16,8 A 10,10 0 0,1 -2,8" fill="none" stroke="#000" strokeWidth="2" />
                    <path d="M 6,8 A 10,10 0 0,1 20,8" fill="none" stroke="#000" strokeWidth="2" />
                    
                    {/* Front Wheel */}
                    <circle cx="13" cy="8" r="8" fill="#333" stroke="#000" strokeWidth="2.5" />
                    <circle cx="13" cy="8" r="3" fill="#fff" />
                    {/* Rear Wheel */}
                    <circle cx="-9" cy="8" r="8" fill="#333" stroke="#000" strokeWidth="2.5" />
                    <circle cx="-9" cy="8" r="3" fill="#fff" />

                    {/* Text on bag */}
                    <text x="-13" y="-19" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle">
                      QUICK
                    </text>
                  </g>

                  {/* Header labels */}
                  <g transform="translate(200, 50)">
                    <text x="0" y="0" fill="#f7cb15" fontSize="15" fontWeight="bold" textAnchor="middle" className="font-sans">
                      QUICK-COMMERCE STORM
                    </text>
                    <text x="0" y="18" fill="#ffffff" fontSize="10" textAnchor="middle" className="font-mono opacity-80">
                      Blinkit & Flipkart Minutes-Delivery Domination
                    </text>
                  </g>
                </g>
              )}

              {/* STAGE 3: MYNTRA FASHION (1000ms - 1500ms) */}
              {activePhase === 'myntra' && (
                <g>
                  {/* Sparkling floating background circles in screen */}
                  <circle cx="130" cy="110" r="8" fill="none" stroke="#ff3f6c" strokeWidth="1" opacity="0.4" />
                  <circle cx="270" cy="120" r="12" fill="none" stroke="#ff3f6c" strokeWidth="1" opacity="0.3" />

                  {/* Parachute Floating Fashion Bag (Floating inside screen y=75 to 195) */}
                  <g transform={`translate(${200 + Math.sin(((time - 1000) / 500) * Math.PI * 2) * 15}, ${82 + ((time - 1000) / 500) * 62})`}>
                    {/* Parachute canopy */}
                    <path d="M -26,-15 C -26,-42 26,-42 26,-15 Z" fill="#ff3f6c" stroke="#000" strokeWidth="2.5" />
                    {/* Canopy segments */}
                    <path d="M -11,-15 C -11,-38 11,-38 11,-15" fill="none" stroke="#000" strokeWidth="1.2" />
                    <path d="M 0,-15 C 0,-40 0,-15" fill="none" stroke="#000" strokeWidth="1.2" />

                    {/* Parachute lines */}
                    <line x1="-22" y1="-15" x2="-10" y2="8" stroke="#ffffff" strokeWidth="1.2" />
                    <line x1="22" y1="-15" x2="10" y2="8" stroke="#ffffff" strokeWidth="1.2" />
                    <line x1="0" y1="-15" x2="0" y2="8" stroke="#ffffff" strokeWidth="1" />

                    {/* Myntra-style Fashion Bag */}
                    <g transform="translate(0, 15)">
                      <rect x="-14" y="-11" width="28" height="22" rx="3" fill="#ffffff" stroke="#000" strokeWidth="2.5" />
                      {/* Pink Handle */}
                      <path d="M -6,-11 C -6,-18 6,-18 6,-11" fill="none" stroke="#ff3f6c" strokeWidth="2.5" />
                      {/* Stylized M logo */}
                      <path d="M -8,5 L -4,-4 L 0,2 L 4,-4 L 8,5" fill="none" stroke="#ff3f6c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>

                  {/* Confetti particles */}
                  <g opacity="0.8">
                    <rect x="140" y="90" width="6" height="6" fill="#ffd700" transform="rotate(45)" />
                    <circle cx="260" cy="100" r="3" fill="#10b981" />
                    <rect x="110" y="160" width="5" height="9" fill="#ff3f6c" transform="rotate(20)" />
                    <circle cx="280" cy="160" r="2.5" fill="#2874f0" />
                  </g>

                  {/* Curriculums Title */}
                  <g transform="translate(200, 50)">
                    <text x="0" y="0" fill="#ff3f6c" fontSize="15" fontWeight="bold" textAnchor="middle" className="font-sans">
                      MYNTRA HIGH-TICKET FASHION
                    </text>
                    <text x="0" y="18" fill="#ffffff" fontSize="10" textAnchor="middle" className="font-mono opacity-80">
                      Cataloging • High-Margin Catalog Launches
                    </text>
                  </g>
                </g>
              )}

              {/* STAGE 4: SELLERSXPERT ULTIMATE BOOST (1500ms - 2000ms) */}
              {activePhase === 'success' && (
                <g>
                  {/* Giant explosion rays inside screen */}
                  <g opacity="0.25">
                    <line x1="200" y1="135" x2="110" y2="85" stroke="#10b981" strokeWidth="2" />
                    <line x1="200" y1="135" x2="290" y2="85" stroke="#10b981" strokeWidth="2" />
                    <line x1="200" y1="135" x2="110" y2="175" stroke="#10b981" strokeWidth="2" />
                    <line x1="200" y1="135" x2="290" y2="175" stroke="#10b981" strokeWidth="2" />
                  </g>

                  {/* Soaring Sales Line Graph Overlay (Perfect containment inside screen glass) */}
                  <path d={`M 100,182 Q 180,${155 - ((time - 1500) / 500) * 55} 300,${180 - ((time - 1500) / 500) * 92}`} fill="none" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="300" cy={180 - ((time - 1500) / 500) * 92} r="6" fill="#ffffff" stroke="#10b981" strokeWidth="3" />

                  {/* The Golden Trophy */}
                  <g transform={`translate(200, 145) scale(${0.7 + Math.sin(((time - 1500) / 500) * Math.PI) * 0.2})`}>
                    <ellipse cx="0" cy="28" rx="24" ry="5" fill="#000" opacity="0.3" />
                    
                    {/* Stem and Base */}
                    <path d="M -8,12 L 8,12 L 5,24 L -5,24 Z" fill="#ffd700" stroke="#000" strokeWidth="2.5" />
                    <rect x="-14" y="22" width="28" height="8" rx="2" fill="#8b5cf6" stroke="#000" strokeWidth="2.5" />

                    {/* Trophy Cup */}
                    <path d="M -18,-11 C -18,14 18,14 18,-11 Z" fill="#ffd700" stroke="#000" strokeWidth="2.5" />
                    
                    {/* Handles */}
                    <path d="M -18,-6 C -26,-6 -26,4 -18,4" fill="none" stroke="#ffd700" strokeWidth="2.5" />
                    <path d="M 18,-6 C 26,-6 26,4 18,4" fill="none" stroke="#ffd700" strokeWidth="2.5" />

                    {/* Number 1 marker */}
                    <text x="0" y="4" fill="#000000" fontSize="12" fontWeight="bold" textAnchor="middle" className="font-sans">
                      1st
                    </text>
                  </g>

                  {/* Star sparkle effects */}
                  <g transform="translate(130, 110) scale(0.55)" className="animate-pulse">
                    <polygon points="10,0 13,7 20,10 13,13 10,20 7,13 0,10 7,7" fill="#ffd700" />
                  </g>
                  <g transform="translate(270, 110) scale(0.55)" className="animate-pulse">
                    <polygon points="10,0 13,7 20,10 13,13 10,20 7,13 0,10 7,7" fill="#ffd700" />
                  </g>

                  {/* Header labels */}
                  <g transform="translate(200, 50)">
                    <text x="0" y="0" fill="#10b981" fontSize="16" fontWeight="bold" textAnchor="middle" className="font-sans animate-bounce">
                      SELLERSXPERT DOMINATION!
                    </text>
                    <text x="0" y="18" fill="#ffffff" fontSize="10" textAnchor="middle" className="font-mono opacity-80">
                      10x Revenue Multiplier • Smart Scaling
                    </text>
                  </g>
                </g>
              )}

              {/* Solid Computer Bezel Frame (Placed on top of animations to clip them perfectly) */}
              <rect x="95" y="75" width="210" height="120" rx="4" fill="none" stroke="#292524" strokeWidth="12" strokeLinejoin="round" />
              {/* Retro Black Inner Bezel Border */}
              <rect x="101" y="81" width="198" height="108" rx="2" fill="none" stroke="#000000" strokeWidth="3" strokeLinejoin="round" />
              {/* Outer Casing Bezel Border */}
              <rect x="89" y="69" width="222" height="132" rx="10" fill="none" stroke="#000000" strokeWidth="3.5" strokeLinejoin="round" />

              {/* Animated Guy Sitting & Mouse-Clicking Doodle (Right of the computer) */}
              <g transform="translate(310, 175)">
                {/* Face/Head looking left at the computer screen */}
                <circle cx="45" cy="-10" r="16" fill="#ffffff" stroke="#000000" strokeWidth="2.5" />
                {/* Hair spike doodles */}
                <path d="M 29,-10 C 27,-22 37,-26 45,-26 C 53,-26 59,-20 61,-10" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 33,-24 L 28,-30 L 37,-28 L 38,-35 L 45,-30 L 48,-36 L 53,-29" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                {/* Face specs / look dot */}
                <circle cx="36" cy="-12" r="3" fill="#000" />
                <path d="M 32,-15 L 40,-15" stroke="#000" strokeWidth="1.5" />
                {/* Happy doodle open mouth */}
                <path d="M 32,-4 Q 38,-1 36,-6" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />
                {/* Body clothing torso */}
                <path d="M 45,6 C 45,25 55,45 55,65 L 70,65 L 70,6 C 65,6 45,6 45,6" fill="#FFE343" stroke="#000000" strokeWidth="2.5" />
                {/* Shoulder joint outline */}
                <path d="M 45,12 C 35,22 30,35 25,48" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />

                {/* Mouse Pad */}
                <rect x="5" y="62" width="50" height="6" rx="2" fill="#2d2d2d" stroke="#000000" strokeWidth="1.5" />

                {/* Mouse Wire going back under the computer bezel */}
                <path d="M 25,56 C 15,45 -10,45 -60,60" fill="none" stroke="#000000" strokeWidth="1.5" strokeDasharray="3,3" />

                {/* Hand-drawn Mouse Doodle */}
                <rect x="20" y="52" width="22" height="12" rx="6" fill="#ffffff" stroke="#000000" strokeWidth="2.5" />
                {/* Mouse split line and buttons details */}
                <line x1="31" y1="52" x2="31" y2="58" stroke="#000000" strokeWidth="1.5" />
                <line x1="20" y1="58" x2="42" y2="58" stroke="#000000" strokeWidth="1.5" />

                {/* Arm and Hand doodle */}
                <path d="M 45,18 C 38,32 30,42 22,54" fill="none" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
                {/* Finger clicking with click math sync */}
                <path 
                  d={`M 22,54 C 22,52 27,${50 + Math.sin(time * 0.015) * 2} 32,${53 + Math.sin(time * 0.015) * 1.5}`} 
                  fill="none" 
                  stroke="#000000" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                />

                {/* Dynamic Click Ripple & Pop bubble when in click state */}
                {(Math.sin(time * 0.015) > 0.4) && (
                  <g>
                    <circle cx="28" cy="48" r="8" fill="none" stroke="#4D96FF" strokeWidth="1.5" opacity="0.8" />
                    <circle cx="28" cy="48" r="14" fill="none" stroke="#4D96FF" strokeWidth="1" opacity="0.5" />
                    <line x1="28" y1="36" x2="28" y2="40" stroke="#FFE343" strokeWidth="2" strokeLinecap="round" />
                    <line x1="18" y1="42" x2="22" y2="44" stroke="#FFE343" strokeWidth="2" strokeLinecap="round" />
                    <line x1="38" y1="42" x2="34" y2="44" stroke="#FFE343" strokeWidth="2" strokeLinecap="round" />
                    <g transform="translate(30, 24)">
                      <rect x="-16" y="-10" width="32" height="14" rx="4" fill="#FF6B6B" stroke="#000" strokeWidth="1.5" />
                      <text x="0" y="1" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono">
                        CLICK!
                      </text>
                    </g>
                  </g>
                )}
              </g>
            </svg>

            {/* Simulated Watermark Logo */}
            <div className="absolute bottom-2 right-2 opacity-50 text-[9px] font-mono text-white flex items-center gap-1">
              <span className="font-sans font-extrabold tracking-wider text-amber-400">SELLERSXPERT</span>
              <span>v1.2</span>
            </div>
          </div>

          {/* Timeline scrubbing line at bottom of screen */}
          <div className="mt-2 bg-black/60 px-2 py-1 rounded border border-neutral-800 flex items-center gap-2">
            <span className="text-[10px] text-stone-400 font-mono">2s Playbar</span>
            <div className="flex-1 h-3 bg-neutral-900 rounded border border-neutral-700 relative overflow-hidden">
              {/* Playback progress indicator */}
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400 transition-all duration-100"
                style={{ width: `${progressPercent}%` }}
              />
              {/* Keyframe indicators */}
              <div className="absolute left-[25%] top-0 w-0.5 h-full bg-black/40" title="Amazon to Flipkart" />
              <div className="absolute left-[50%] top-0 w-0.5 h-full bg-black/40" title="Flipkart to Myntra" />
              <div className="absolute left-[75%] top-0 w-0.5 h-full bg-black/40" title="Myntra to Scale" />
            </div>
            <span className="text-[10px] text-stone-300 font-mono font-bold">
              {Math.round(progressPercent)}%
            </span>
          </div>
        </div>

        {/* Vintage Physical TV Controls & Dials */}
        <div className="mt-4 pt-4 border-t-2 border-black flex flex-wrap gap-4 items-center justify-between">
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-black border-2 border-black rounded-lg shadow-neo-sm font-bold text-xs flex items-center gap-1 transition-all"
              title={isPlaying ? "Pause 2s Video Loop" : "Play 2s Video Loop"}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{isPlaying ? 'Pause' : 'Play Loop'}</span>
            </button>

            <button
              onClick={handleRestart}
              className="p-2 bg-stone-100 hover:bg-stone-200 active:translate-y-0.5 text-black border-2 border-black rounded-lg shadow-neo-sm text-xs flex items-center gap-1 transition-all"
              title="Reset loop timeline"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>

          {/* Synthesizer Audio Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsMuted(!isMuted);
                playSynthSound(440, 'sine', 0.1);
              }}
              className={`p-2 border-2 border-black rounded-lg shadow-neo-sm text-xs flex items-center gap-1 transition-all active:translate-y-0.5 ${
                isMuted 
                  ? 'bg-red-200 text-red-800 hover:bg-red-100' 
                  : 'bg-green-200 text-green-800 hover:bg-green-100'
              }`}
              title={isMuted ? "Unmute rhythmic 8-bit sound fx" : "Mute 8-bit sound fx"}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span className="font-mono text-xs">{isMuted ? 'Muted' : 'Beeps ON'}</span>
            </button>
          </div>

          {/* Speed Dial Multiplier */}
          <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-lg border-2 border-black text-xs font-mono">
            <span className="text-stone-500 pl-1 select-none text-[10px]">Speed:</span>
            {[0.5, 1, 2].map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s as any)}
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                  speed === s ? 'bg-black text-white' : 'hover:bg-stone-200'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic Instructional Balloon */}
        <div className="mt-3 bg-stone-900 text-amber-300 font-mono text-[11px] p-2 rounded-lg border border-neutral-700 leading-relaxed">
          <div className="font-bold mb-0.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
            Active Module Curriculum Preview:
          </div>
          <div className="italic">
            {activePhase === 'amazon' && '» Learn Buybox formulas, PPC bid multipliers, and A+ Enhanced content workflows.'}
            {activePhase === 'blinkit' && '» Master regional micro-warehouse cataloging and real-time out-of-stock recovery hacks.'}
            {activePhase === 'myntra' && '» High-margin catalog styling, influencer attribution loops, and visual sorting rules.'}
            {activePhase === 'success' && '» SellersXpert multi-channel growth suite: scaling revenue up to 10x with custom playbooks.'}
          </div>
        </div>
      </div>
    </div>
  );
}
