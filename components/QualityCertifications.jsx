
import React from 'react';
import { Award, Shield, CheckCircle, Factory } from 'lucide-react';

const QualityCertifications = () => {
  const certifications = [
    { title: 'FSSAI Certified', icon: <Shield className="text-brand-freshGreen" /> },
    { title: 'ISO Certified', icon: <Award className="text-brand-brown" /> },
    { title: '90%+ Retention', icon: <CheckCircle className="text-brand-deepGreen" /> },
    { title: 'Modern Facility', icon: <Factory className="text-brand-brown" /> }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif text-brand-charcoal">Quality Assured</h2>
          <p className="text-brand-charcoal/60 max-w-xl mx-auto">Our manufacturing standards meet global quality benchmarks to ensure you get nothing but the best.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {certifications.map((item, idx) => (
            <div key={idx} className="bg-brand-cream/20 p-8 rounded-2xl flex flex-col items-center justify-center space-y-4 shadow-premium border border-brand-brown/5 group hover:bg-brand-cream/40 transition-all duration-300">
              <div className="transform group-hover:scale-110 transition-transform duration-300">
                {React.cloneElement(item.icon, { size: 36 })}
              </div>
              <h4 className="font-semibold text-brand-charcoal text-center">{item.title}</h4>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <p className="text-sm text-brand-charcoal/50 italic">
             Modern Karnataka Manufacturing Facility | Cold Chain Optimization | Sustainable Packaging
           </p>
        </div>
      </div>
    </div>
  );
};

export default QualityCertifications;
