
import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import logo from '../assets/CheRaVaNa _Logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Our Story', href: '#founders' },
    { name: 'Market', href: '#market' },
    { name: 'Mission', href: '#mission' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-cream/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-12 w-auto" />
          <div className="text-2xl font-serif font-bold tracking-tight text-brand-deepGreen">
            Che<span className="text-brand-brown">Ra</span>VaNa
          </div>
          <span className="hidden sm:block text-[10px] uppercase tracking-widest text-brand-freshGreen mt-1 border-l border-brand-brown/30 pl-2">
            Nature to Nutrition
          </span>
        </a>

        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href.replace('#', '')); }}
              className="text-sm font-medium hover:text-brand-freshGreen transition-colors text-brand-charcoal/80"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => scrollToSection('products')}
            className="bg-brand-deepGreen text-brand-cream px-6 py-2 rounded-full text-sm font-semibold hover:bg-brand-brown transition-all duration-300 flex items-center space-x-2 shadow-sm"
          >
            <span>Shop Now</span>
            <ShoppingBag size={16} />
          </button>
        </div>

        <button className="md:hidden text-brand-deepGreen" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-cream border-t border-brand-brown/10 p-6 flex flex-col space-y-4 shadow-lg animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-brand-charcoal"
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href.replace('#', '')); }}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => scrollToSection('products')}
            className="w-full bg-brand-deepGreen text-brand-cream px-6 py-3 rounded-full text-lg font-semibold shadow-md"
          >
            Explore Superfoods
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
