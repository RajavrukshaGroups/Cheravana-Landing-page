
import React from 'react';
import { Leaf, Sun, Zap, ShieldCheck } from 'lucide-react';

const ProblemSolution = () => {
  const solutions = [
    { title: '100% Natural', icon: <Leaf className="text-brand-freshGreen" />, desc: 'No synthetic additives.' },
    { title: 'Sun-Dried', icon: <Sun className="text-brand-brown" />, desc: 'Nutrient retention prioritized.' },
    { title: 'Zero Preservatives', icon: <ShieldCheck className="text-brand-deepGreen" />, desc: 'Pure ingredient integrity.' },
    { title: 'Modern Ayurveda', icon: <Zap className="text-brand-purple" />, desc: 'Ancient wisdom, modern tech.' },
  ];

  return (
    <div className="py-24 bg-[#EFEBE3]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-serif text-brand-charcoal">The Modern Nutritional Gap</h2>
            <div className="w-20 h-1 bg-brand-brown/30"></div>
            <p className="text-lg text-brand-charcoal/80 leading-relaxed">
              In today's fast-paced urban lifestyle, "hidden hunger" is a growing reality. Despite calorie-rich diets, our bodies are often deprived of essential micronutrients. 
            </p>
            <p className="text-brand-charcoal/70">
              The demand for clean-label, transparently sourced nutrition has never been higher. Most market alternatives rely on chemical stabilization, losing the vital life force of the food.
            </p>
            <div className="pt-4 flex items-center space-x-4">
               <div className="p-3 bg-brand-cream rounded-full">
                  <span className="text-brand-brown font-serif italic font-bold text-xl">"</span>
               </div>
               <p className="italic text-brand-charcoal/60">Bridging the gap between ancient heritage and modern needs.</p>
            </div>
          </div>
          
          <div className="bg-brand-cream/50 rounded-3xl p-10 lg:p-14 border border-brand-brown/10 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-freshGreen/5 rounded-full -mr-16 -mt-16"></div>
             
             <h3 className="text-3xl font-serif text-brand-deepGreen mb-10 text-center">Our Solution</h3>
             <div className="grid sm:grid-cols-2 gap-10">
                {solutions.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center space-y-3 group">
                    <div className="w-16 h-16 rounded-2xl bg-brand-cream flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow border border-brand-brown/5">
                      {React.cloneElement(item.icon, { size: 28 })}
                    </div>
                    <h4 className="font-semibold text-brand-charcoal">{item.title}</h4>
                    <p className="text-xs text-brand-charcoal/50 uppercase tracking-widest">{item.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolution;
