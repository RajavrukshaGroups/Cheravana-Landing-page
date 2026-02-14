
import React from 'react';
import HeroImage from '../assets/HeroImage.png'
import ProductDetail from '../assets/ProductDetail.png'

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen pt-32 pb-20 overflow-hidden grainy bg-brand-cream">
      {/* Organic Background Elements */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-brand-freshGreen/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-brand-brown/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 fade-in">
            <div className="inline-block px-4 py-1.5 rounded-full bg-brand-freshGreen/10 text-brand-deepGreen text-xs font-semibold tracking-widest uppercase">
              100% Sustainably Sourced from Karnataka
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-serif text-brand-charcoal leading-[1.1]">
              Redefining Wellness Through <span className="text-brand-deepGreen">Nature's Superfoods</span>
            </h1>
            
            <p className="text-lg text-brand-charcoal/70 leading-relaxed max-w-lg">
              Nutrient-dense. Sun-dried. Zero preservatives. Experience the pure essence of Ayurvedic wisdom preserved through modern food technology.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
              <button 
                onClick={() => scrollToSection('products')}
                className="bg-brand-deepGreen text-brand-cream px-8 py-4 rounded-full font-semibold hover:bg-brand-brown transition-all duration-300 transform hover:scale-105 shadow-premium"
              >
                Explore Superfoods
              </button>
              <button 
                onClick={() => scrollToSection('products')}
                className="border-2 border-brand-deepGreen text-brand-deepGreen px-8 py-4 rounded-full font-semibold hover:bg-brand-deepGreen hover:text-brand-cream transition-all duration-300"
              >
                Shop Now
              </button>
            </div>
            
            <div className="flex items-center space-x-6 pt-8">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-cream overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-brand-charcoal/60">
                Trusted by <span className="font-bold text-brand-deepGreen">10,000+</span> wellness enthusiasts
              </p>
            </div>
          </div>
          
          <div className="relative fade-in delay-300">
            {/* Main Product Image */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={HeroImage}
                alt="Superfood Ingredients" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Accent Elements */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-cream p-4 rounded-2xl shadow-premium z-20 border border-brand-brown/10 hidden lg:block">
              <img 
                src={ProductDetail} 
                alt="Product Detail" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-deepGreen/10 rounded-full blur-xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
