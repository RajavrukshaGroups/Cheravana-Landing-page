
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-deepGreen text-brand-cream grainy pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <h2 className="text-5xl md:text-6xl font-serif">Join the Wellness Tribe</h2>
          <p className="text-xl text-brand-cream/70 max-w-xl">
            Nourish your health. Naturally. Secure your path to holistic wellbeing today.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => scrollToSection('products')}
              className="bg-brand-cream text-brand-deepGreen px-10 py-4 rounded-full font-bold hover:bg-brand-brown hover:text-white transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Shop Now
            </button>
            {/* <button 
              onClick={() => scrollToSection('contact')}
              className="border-2 border-brand-cream text-brand-cream px-10 py-4 rounded-full font-bold hover:bg-brand-cream hover:text-brand-deepGreen transition-all duration-300"
            >
              Contact Us
            </button> */}
            <button
                onClick={() => {
                  window.open("https://wa.me/919980009516", "_blank");
                }}
                className="border-2 border-brand-cream text-brand-cream px-10 py-4 rounded-full font-bold hover:bg-brand-cream hover:text-brand-deepGreen transition-all duration-300"
              >
                Contact Us
          </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
          <div className="space-y-6">
            <div className="text-3xl font-serif font-bold tracking-tight">
              Che<span className="text-brand-brown">Ra</span>VaNa
            </div>
            <p className="text-sm text-brand-cream/50 leading-relaxed">
              Premium Ayurvedic superfoods sourced sustainably from the heart of Karnataka. Nature's finest, delivered to your doorstep.
            </p>
            {/* <div className="flex space-x-4">
              <Instagram className="cursor-pointer hover:text-brand-brown transition-colors" />
              <Facebook className="cursor-pointer hover:text-brand-brown transition-colors" />
              <Twitter className="cursor-pointer hover:text-brand-brown transition-colors" />
            </div> */}
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-serif font-bold">Quick Links</h4>
            <ul className="space-y-4 text-sm text-brand-cream/60">
              <li><button onClick={() => scrollToSection('products')} className="hover:text-brand-cream transition-colors text-left w-full">Superfoods Portfolio</button></li>
              <li><button onClick={() => scrollToSection('founders')} className="hover:text-brand-cream transition-colors text-left w-full">Our Story</button></li>
              <li><button onClick={() => scrollToSection('market')} className="hover:text-brand-cream transition-colors text-left w-full">Market Opportunity</button></li>
              <li><button onClick={() => scrollToSection('mission')} className="hover:text-brand-cream transition-colors text-left w-full">Impact & Mission</button></li>
            </ul>
          </div>

          <div className="space-y-6 md:col-span-2">
            <h4 className="text-lg font-serif font-bold">Contact Info</h4>
            <div className="grid sm:grid-cols-2 gap-8">
               <div className="space-y-4 text-sm text-brand-cream/60">
                 <div className="flex items-center space-x-3">
                   <Mail size={18} className="text-brand-brown" />
                   <span>info@focusintsol.com</span>
                 </div>
                 <div className="flex items-center space-x-3">
                   <Phone size={18} className="text-brand-brown" />
                   <span>+91 99800 09516</span>
                 </div>
                 <div className="flex items-center space-x-3">
                   <Phone size={18} className="text-brand-brown" />
                   <span>+91 99013 00615</span>
                 </div>
               </div>
               <div className="flex items-start space-x-3 text-sm text-brand-cream/60">
                 <MapPin size={18} className="text-brand-brown mt-1" />
                 <span>Manufacturing Facility,<br />Karnataka, India</span>
               </div>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/5 text-center text-[10px] uppercase tracking-[0.2em] text-brand-cream/30">
          © {new Date().getFullYear()} CheRaVaNa – Nature to Nutrition. All Rights Reserved. | Powered by <a href="https://digitaleliteservices.in/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors text-white/55 underline-offset-4 decoration-brand-brown/30">Digital Elite Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
