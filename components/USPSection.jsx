
import React from 'react';
import { Check } from 'lucide-react';

const USPSection = () => {
  const usps = [
    "Pure & Clean",
    "Zero Additives",
    "Single Ingredient Integrity",
    "Vegan & Gluten Free",
    "No Refrigeration Required",
    "Eco-Friendly Shipping"
  ];

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-4xl font-serif text-brand-charcoal leading-tight">
              Why CheRaVaNa <br /> 
              <span className="text-brand-freshGreen italic font-normal">Is Different?</span>
            </h2>
            <p className="text-brand-charcoal/70 leading-relaxed">
              We don't just sell products; we preserve traditions. Every single ingredient is sourced directly from farmers who share our commitment to earth-friendly practices.
            </p>
            <div className="pt-4">
               <div className="p-8 border-l-4 border-brand-brown/20 bg-brand-cream/30 rounded-r-2xl">
                  <p className="text-brand-charcoal/80 font-medium">
                    "Our goal is to bring the luxury of pure nature into every modern household, without compromising on nutritional value."
                  </p>
               </div>
            </div>
          </div>
          
          <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12 relative">
            <div className="hidden sm:block absolute top-0 bottom-0 left-1/2 w-px bg-brand-brown/10 -translate-x-1/2"></div>
            
            {usps.map((usp, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-freshGreen/10 flex items-center justify-center">
                  <Check size={16} className="text-brand-freshGreen" />
                </div>
                <span className="text-lg font-serif text-brand-charcoal">{usp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default USPSection;
