
import React from 'react';
import Founder2 from '../assets/Founder2.jpg';
import Founder1 from '../assets/Founder1.jpg';

const FounderStory = () => {
  return (
    <div className="py-24 bg-brand-cream/80 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
               <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-premium hover:grayscale-0 transition-all duration-700">
                    <img src={Founder1} alt="Mrs Umavathi" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-center font-serif text-brand-deepGreen font-bold">Mrs Umavathi</h4>
               </div>
               <div className="space-y-4 mt-12">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-premium  hover:grayscale-0 transition-all duration-700">
                    <img src={Founder2} alt="Mrs Bharthi Patel" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-center font-serif text-brand-deepGreen font-bold">Mrs Bharthi Patel</h4>
               </div>
            </div>
            
            <div className="md:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal leading-tight">The Hearts Behind <br /> <span className="text-brand-brown italic">CheRaVaNa</span></h2>
              <div className="w-20 h-1 bg-brand-brown/30"></div>
              <p className="text-lg text-brand-charcoal/80 leading-relaxed font-serif">
                Born from a shared passion to empower women artisans and preserve traditional craftsmanship while creating modern wellness solutions.
              </p>
              <p className="text-brand-charcoal/70 leading-relaxed">
                Our founders believe that nutrition is more than just calories; it's a connection to the soil and a tribute to ancestral wisdom. By working directly with women artisans in rural Karnataka, we ensure that every jar of CheRaVaNa supports a livelihood and keeps a legacy alive.
              </p>
              
              <div className="pt-6 border-t border-brand-brown/10">
                <p className="text-sm uppercase tracking-widest text-brand-freshGreen font-bold">A Shared Legacy of Health</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FounderStory;
