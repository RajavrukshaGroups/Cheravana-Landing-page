
import React from 'react';
import { Quote } from 'lucide-react';

const MissionVision = () => {
  return (
    <div className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-0 border border-brand-brown/10 rounded-3xl overflow-hidden shadow-premium">
          <div className="p-12 md:p-20 bg-brand-cream flex flex-col justify-center space-y-8 relative">
            <Quote className="absolute top-10 left-10 text-brand-freshGreen/10 w-24 h-24 rotate-180" />
            <div className="relative z-10 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] text-brand-freshGreen font-bold">Our Mission</span>
              <h3 className="text-4xl lg:text-5xl font-serif text-brand-charcoal italic leading-tight">
                Empowering artisans by preserving traditional craftsmanship and promoting global market connections.
              </h3>
            </div>
          </div>
          
          <div className="p-12 md:p-20 bg-brand-deepGreen text-brand-cream flex flex-col justify-center space-y-8 relative">
            <Quote className="absolute bottom-10 right-10 text-white/5 w-24 h-24" />
            <div className="relative z-10 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] text-brand-cream/60 font-bold">Our Vision</span>
              <h3 className="text-4xl lg:text-5xl font-serif leading-tight">
                Preserving and elevating traditional artisan skills across generations.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
