
import React from 'react';
import { TrendingUp, Users, Target } from 'lucide-react';

const MarketOpportunity = () => {
  const data = [
    { year: 'Year 1', height: 35, value: '35%' },
    { year: 'Year 2', height: 50, value: '50%' },
    { year: 'Year 3', height: 65, value: '65%' },
    { year: 'Year 4', height: 80, value: '80%' },
    { year: 'Year 5', height: 100, value: '100%' },
  ];

  return (
    <div className="py-24 bg-brand-deepGreen text-brand-cream relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top-right"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-freshGreen/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif">Market Opportunity</h2>
              <p className="text-brand-cream/70 text-lg leading-relaxed max-w-md">
                CheRaVaNa is positioned at the intersection of a massive cultural shift towards preventative wellness and the revival of heritage foods.
              </p>
            </div>
            
            <div className="space-y-10">
              <div className="flex items-center space-x-6 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-brown group-hover:scale-110 transition-all duration-500">
                  <TrendingUp size={28} />
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold">$30 Billion</p>
                  <p className="text-sm uppercase tracking-widest text-brand-cream/60">Indian Health Market Size</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-freshGreen group-hover:scale-110 transition-all duration-500">
                  <Users size={28} />
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold">20% CAGR</p>
                  <p className="text-sm uppercase tracking-widest text-brand-cream/60">Annual Industry Growth</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-pink group-hover:scale-110 transition-all duration-500">
                  <Target size={28} />
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold">The Revival</p>
                  <p className="text-sm uppercase tracking-widest text-brand-cream/60">Forgotten Superfoods Demand</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-brand-darkGreen/95 backdrop-blur-md rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl relative">
            <h3 className="text-xl font-serif mb-12 text-center text-white/90 tracking-wide">Market Trajectory (Est. Growth)</h3>
            
            {/* Chart Container with explicit height */}
            <div className="flex items-end justify-around h-80 px-2 relative">
              {/* Horizontal Grid Lines */}
              <div className="absolute inset-x-0 top-0 bottom-10 flex flex-col justify-between pointer-events-none px-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-full h-px bg-white/10"></div>
                ))}
              </div>

              {data.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center group relative z-10 w-full h-full justify-end pb-10">
                  {/* Data Value Label */}
                  <span className="mb-3 text-[11px] font-bold text-brand-freshGreen group-hover:text-brand-brown transition-all duration-300">
                    {item.value}
                  </span>
                  
                  {/* Bar Wrapper to ensure height: X% works */}
                  <div className="relative w-10 md:w-14 flex items-end justify-center" style={{ height: '100%' }}>
                    {/* Optional: Background Track for the Bar */}
                    <div className="absolute inset-x-0 bottom-0 h-full bg-white/5 rounded-t-lg pointer-events-none"></div>
                    
                    {/* The Vertical Bar */}
                    <div 
                      className="w-full bg-gradient-to-t from-brand-freshGreen/90 to-brand-freshGreen rounded-t-lg transition-all duration-1000 ease-out shadow-lg group-hover:from-brand-brown/90 group-hover:to-brand-brown relative overflow-hidden"
                      style={{ height: `${item.height}%` }}
                    >
                      {/* Top Highlight Shine */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-white/30"></div>
                      {/* Inner Glow Effect */}
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  </div>
                  
                  {/* Year Label - Positioned below the flex-end container */}
                  <div className="absolute bottom-0 w-full text-center">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-cream/40 group-hover:text-white transition-colors">
                      {item.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 p-6 rounded-2xl bg-brand-deepGreen/60 border border-white/5 text-center shadow-inner">
              <p className="text-sm italic text-brand-cream/70 leading-relaxed">
                "A high-growth sector fueled by rising health awareness and digital accessibility in tier 2 and 3 cities."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketOpportunity;
