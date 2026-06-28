import { useState } from 'react';
import { motion } from 'motion/react';
import { IndianRupee, HelpCircle, ArrowRight, Zap, Target, Award } from 'lucide-react';
import { PlatformType } from '../types';

export default function ProfitCalculator() {
  const [platform, setPlatform] = useState<PlatformType>('amazon');
  const [avgPrice, setAvgPrice] = useState<number>(499);
  const [currentOrders, setCurrentOrders] = useState<number>(150);

  // Platform specific optimization multipliers and margins
  const platformModifiers = {
    amazon: { marginMultiplier: 1.25, orderBoost: 2.8, feeReduction: '22%', avgRefundCut: '15%' },
    flipkart: { marginMultiplier: 1.20, orderBoost: 2.5, feeReduction: '18%', avgRefundCut: '12%' },
    myntra: { marginMultiplier: 1.45, orderBoost: 3.2, feeReduction: '30%', avgRefundCut: '25%' },
    blinkit: { marginMultiplier: 1.15, orderBoost: 3.9, feeReduction: '15%', avgRefundCut: '5%' },
    'quick-commerce': { marginMultiplier: 1.18, orderBoost: 3.6, feeReduction: '16%', avgRefundCut: '8%' },
  };

  const activeModifier = platformModifiers[platform];

  // Calculations
  const currentRevenue = currentOrders * avgPrice;
  const currentProfit = currentRevenue * 0.12; // Baseline 12% margin

  // SellersXpert scaling calculations
  const scaledOrders = Math.round(currentOrders * activeModifier.orderBoost);
  const scaledPrice = avgPrice; // Keep constant, or slightly optimize
  const scaledRevenue = scaledOrders * scaledPrice;
  const optimizedMargin = 0.12 * activeModifier.marginMultiplier; // Increased margin due to cost saves
  const scaledProfit = scaledRevenue * optimizedMargin;

  const profitIncrease = scaledProfit - currentProfit;
  const percentGrowth = Math.round((profitIncrease / (currentProfit || 1)) * 100);

  return (
    <div id="profit-calculator-root" className="bg-amber-100/40 border-4 border-black rounded-3xl p-6 md:p-8 shadow-neo-lg relative">
      
      {/* Hand drawn absolute label */}
      <div className="absolute -top-3.5 left-6 bg-emerald-300 text-black border-2 border-black px-3 py-1 rounded-xl text-xs font-mono font-bold shadow-neo-sm">
        📈 Interactive Profit Estimator
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-2">
        
        {/* Left Side: Interactive Sliders */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-stone-900">Calculate Your SellersXpert Scaling</h3>
            <p className="font-doodle text-stone-600 text-sm mt-1">
              Select your platform and slide the sliders to see projection metrics
            </p>
          </div>

          {/* Platform Quick Select */}
          <div className="space-y-2">
            <label className="block text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
              Target E-Commerce Channel
            </label>
            <div className="flex flex-wrap gap-2">
              {(['amazon', 'flipkart', 'myntra', 'blinkit', 'quick-commerce'] as PlatformType[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPlatform(p)}
                  className={`px-3 py-1.5 rounded-lg border-2 border-black text-xs font-bold transition-all cursor-pointer ${
                    platform === p
                      ? 'bg-black text-white shadow-neo-sm'
                      : 'bg-white hover:bg-stone-50 text-stone-700'
                  }`}
                >
                  {p === 'quick-commerce' ? 'Zepto/Instamart' : p.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Slider 1: Avg Order Price */}
          <div className="space-y-3 bg-white p-4 rounded-xl border-2 border-black shadow-neo-sm">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                Avg Selling Price (ASP)
              </span>
              <span className="text-sm font-bold bg-amber-200 px-2 py-0.5 rounded border border-black flex items-center">
                <IndianRupee size={12} />
                {avgPrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="99"
              max="4999"
              step="50"
              value={avgPrice}
              onChange={(e) => setAvgPrice(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400">
              <span>₹99</span>
              <span>₹2,500</span>
              <span>₹5,000+</span>
            </div>
          </div>

          {/* Slider 2: Current Orders */}
          <div className="space-y-3 bg-white p-4 rounded-xl border-2 border-black shadow-neo-sm">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono uppercase tracking-wide text-stone-500 font-bold">
                Current Monthly Orders
              </span>
              <span className="text-sm font-bold bg-violet-200 px-2 py-0.5 rounded border border-black">
                {currentOrders === 0 ? 'Starting Fresh 🚀' : `${currentOrders} orders`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="2000"
              step="10"
              value={currentOrders}
              onChange={(e) => setCurrentOrders(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400">
              <span>0 (New Seller)</span>
              <span>1,000</span>
              <span>2,000+ orders</span>
            </div>
          </div>

          {/* Core Optimization Levers */}
          <div className="p-3.5 bg-white border-2 border-black rounded-xl">
            <h4 className="text-xs font-mono font-bold uppercase text-stone-500 mb-2 flex items-center gap-1">
              <Zap size={12} className="text-amber-500" />
              SellersXpert Platform Multipliers:
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-1.5 bg-stone-50 rounded border border-black/10">
                <div className="text-xs text-stone-500 font-mono">Order Scale</div>
                <div className="font-bold text-sm text-stone-800">+{Math.round((activeModifier.orderBoost - 1) * 100)}%</div>
              </div>
              <div className="p-1.5 bg-stone-50 rounded border border-black/10">
                <div className="text-xs text-stone-500 font-mono">Fee Saved</div>
                <div className="font-bold text-sm text-emerald-600">-{activeModifier.feeReduction}</div>
              </div>
              <div className="p-1.5 bg-stone-50 rounded border border-black/10">
                <div className="text-xs text-stone-500 font-mono">Returns Cut</div>
                <div className="font-bold text-sm text-rose-500">-{activeModifier.avgRefundCut}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Projections & Visual 3D Bar Comparison */}
        <div className="lg:col-span-6 bg-white border-4 border-black rounded-2xl p-6 flex flex-col justify-between h-full shadow-neo">
          
          <div className="text-center mb-4 pb-4 border-b-2 border-dashed border-black/10">
            <span className="font-mono text-xs uppercase text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-300">
              💰 Estimated Growth Potential
            </span>
            <div className="text-4xl font-black text-emerald-500 mt-2">
              +₹{Math.round(profitIncrease).toLocaleString()}/mo
            </div>
            <p className="font-doodle text-stone-600 text-sm mt-1">
              Expanding your net profits by <strong className="text-stone-900">{percentGrowth}%</strong>
            </p>
          </div>

          {/* Animated Bar comparison charts */}
          <div className="space-y-4">
            {/* Current revenue bar */}
            <div>
              <div className="flex justify-between text-xs font-mono font-bold text-stone-500 mb-1">
                <span>Your Current Monthly Profit</span>
                <span>₹{Math.round(currentProfit).toLocaleString()}</span>
              </div>
              <div className="h-6 bg-stone-100 rounded-lg border-2 border-black overflow-hidden relative shadow-neo-sm">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(10, Math.min(100, (currentProfit / (scaledProfit || 1)) * 100))}%` }}
                  className="h-full bg-stone-400 border-r-2 border-black"
                />
                <span className="absolute inset-0 flex items-center pl-3 text-[10px] font-mono text-stone-800 font-bold">
                  12% baseline margin
                </span>
              </div>
            </div>

            {/* Target projected revenue bar */}
            <div>
              <div className="flex justify-between text-xs font-mono font-bold text-stone-800 mb-1">
                <span>Projected SellersXpert Profit</span>
                <span className="text-emerald-600 font-black">₹{Math.round(scaledProfit).toLocaleString()}</span>
              </div>
              <div className="h-8 bg-stone-100 rounded-lg border-2 border-black overflow-hidden relative shadow-neo-sm">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-green-500 border-r-2 border-black"
                />
                <span className="absolute inset-0 flex items-center pl-3 text-xs font-mono text-white font-extrabold drop-shadow">
                  ⚡ {Math.round(optimizedMargin * 100)}% optimized margin due to catalog hacks!
                </span>
              </div>
            </div>
          </div>

          {/* Quick stats grid */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t-2 border-black/10 text-center">
            <div className="p-2 bg-stone-50 rounded-xl border border-black/10">
              <div className="text-[10px] font-mono text-stone-500 uppercase">Projected Orders</div>
              <div className="text-lg font-black text-stone-800">{scaledOrders} / mo</div>
            </div>
            <div className="p-2 bg-stone-50 rounded-xl border border-black/10">
              <div className="text-[10px] font-mono text-stone-500 uppercase">Projected Revenue</div>
              <div className="text-lg font-black text-stone-800">₹{Math.round(scaledRevenue).toLocaleString()}</div>
            </div>
          </div>

          {/* Bottom message */}
          <div className="mt-4 text-[11px] font-mono text-stone-500 text-center leading-relaxed">
            *Projections are calculated based on average performance metrics of 800+ SellersXpert graduates. Individual growth rates may vary by platform.
          </div>

        </div>

      </div>
    </div>
  );
}
