
import React from 'react';
import { ArrowRight, Weight, Info } from 'lucide-react';
import CurryLeaves from '../assets/curryLeaves.png';
import Moringa from '../assets/moringa.png';
import Beetroot from '../assets/beetroot.png';
import ginger from '../assets/ginger.png';
import PapayaLeaf from '../assets/papayaLeaf.png';
import Jammon from '../assets/jammon.png';
import rosella from '../assets/rosella.png';
import Baobab from '../assets/Baobab.png';
import Amla from '../assets/Amla.png';
import Carrot from '../assets/Carrot.png';
import ABC from '../assets/ABC.png';
import Wheatgrass from '../assets/Wheatgrass.png';
import Methi from '../assets/Methi.png';
import PanLeaf from '../assets/PanLeaf.png';
import GuavaLeaf from '../assets/GuavaLeaf.png';
import Neem from '../assets/Neem.png';
import PeepalLeaf from '../assets/PeepalLeaf.png';

const ProductPortfolio = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const categories = [
    {
      title: 'Premium Superfruit & Nutrition',
      products: [
        { 
          name: 'Baobab Powder', 
          category: 'Fiber & Digestive Support', 
          packSize: '100g', 
          dosage: '1-2 spoons daily',
          benefit: 'Naturally high source of soluble dietary fiber (18% DV per tbsp). Supports intestinal function.',
          image: Baobab, 
          color: 'bg-brand-brown/5' 
        },
        { 
          name: 'ABC Powder', 
          category: 'Immunity & Detox', 
          packSize: '70g', 
          dosage: '5-10g daily (2 glasses)',
          benefit: 'Nutrient-dense blend of Apple, Beet, and Carrot. Improves skin, hair, and liver detoxification.',
          image: ABC, 
          color: 'bg-brand-pink/5' 
        },
        { 
          name: 'Beetroot Powder', 
          category: 'Immune System Boost', 
          packSize: '70g', 
          dosage: '5-10g daily',
          benefit: 'Rich in vitamins and minerals. Boosts immune system function and maintains overall vitality.',
          image: Beetroot, 
          color: 'bg-brand-pink/5' 
        },
        { 
          name: 'Carrot Powder', 
          category: 'Eye Health & Vision', 
          packSize: '70g', 
          dosage: '5-10g daily',
          benefit: 'Packed with Beta-carotene. Supports eye health and provides essential vision protection.',
          image: Carrot, 
          color: 'bg-brand-brown/5' 
        },
        { 
          name: 'Jamun Fruit Powder', 
          category: 'Anti-Ageing & Skin', 
          packSize: '70g', 
          dosage: '5-10g daily',
          benefit: 'Derived from Indian Blackberry. Promotes radiant skin and powerful anti-ageing properties.',
          image: Jammon, 
          color: 'bg-brand-purple/5' 
        },
        { 
          name: 'Amla Powder', 
          category: 'High Vitamin C', 
          packSize: '70g', 
          dosage: '5-10g daily',
          benefit: 'Indian Gooseberry known for high Vitamin C. May help in reducing cancer risks.',
          image: Amla, 
          color: 'bg-brand-freshGreen/5' 
        },
        { 
          name: 'Rosella Powder', 
          category: 'Heart Health & Immunity', 
          packSize: '100g', 
          dosage: 'Upto 5g daily',
          benefit: 'Natural food coloring agent rich in antioxidants and polyphenols for cardiovascular support.',
          image: rosella, 
          color: 'bg-brand-pink/10' 
        }
      ]
    },
    {
      title: 'Vital Leaf & Wellness Powders',
      products: [
        { 
          name: 'Moringa Powder', 
          category: 'Multivitamin Superfood', 
          packSize: '100g', 
          dosage: '1 spoon daily',
          benefit: 'Perfect for soups, paratha, or tea. Essential for daily nutrient supplementation.',
          image: Moringa, 
          color: 'bg-brand-freshGreen/5' 
        },
        { 
          name: 'Curry Leaf Powder', 
          category: 'Culinary & Hair Care', 
          packSize: '100g', 
          dosage: 'As per requirement',
          benefit: 'Versatile for rice dishes and stews. Highly effective for traditional hair care routines.',
          image: CurryLeaves, 
          color: 'bg-brand-deepGreen/5' 
        },
        { 
          name: 'Papaya Leaf Powder', 
          category: 'Immunity & Platelets', 
          packSize: '100g', 
          dosage: 'With luke warm water',
          benefit: 'Aids digestion via papain enzymes. Popularly used to support platelet counts.',
          image: PapayaLeaf, 
          color: 'bg-brand-freshGreen/5' 
        },
        { 
          name: 'Wheatgrass Powder', 
          category: 'Blood Sugar Control', 
          packSize: '70g', 
          dosage: '5-10g per day',
          benefit: 'A potent detoxifier that improves blood sugar regulation and metabolic health.',
          image: Wheatgrass, 
          color: 'bg-brand-freshGreen/10' 
        },
        { 
          name: 'Methi Leaf Powder', 
          category: 'Iron & Fiber Power', 
          packSize: '70g', 
          dosage: 'As per requirement',
          benefit: 'Nutritional powerhouse rich in fiber and iron. Enhances flavor in gourmet curries.',
          image: Methi, 
          color: 'bg-brand-brown/5' 
        },
        { 
          name: 'Neem Powder', 
          category: 'Detox & Medicinal', 
          packSize: '70g', 
          dosage: 'Medicinal usage',
          benefit: 'Antibacterial properties for dental health, skin care, and internal detoxification.',
          image: Neem, 
          color: 'bg-brand-deepGreen/10' 
        }
      ]
    },
    {
      title: 'Specialized Herbal Solutions',
      products: [
        { 
          name: 'Ginger Powder', 
          category: 'Cardiovascular Health', 
          packSize: '70g', 
          dosage: 'As per requirement',
          benefit: 'Supports healthy circulation and provides natural relief for digestion.',
          image: ginger, 
          color: 'bg-brand-brown/5' 
        },
        { 
          name: 'Pan Leaf Powder', 
          category: 'Mouth Freshener', 
          packSize: '70g', 
          dosage: 'Culinary usage',
          benefit: 'Derived from Betel leaves. Ideal for ice creams and sweet Pan-flavored preparations.',
          image: PanLeaf, 
          color: 'bg-brand-freshGreen/5' 
        },
        { 
          name: 'Guava Leaf Powder', 
          category: 'Diabetic Support', 
          packSize: '70g', 
          dosage: 'Guava Tea',
          benefit: 'Used in medicinal tea preparations, especially beneficial for diabetic management.',
          image: GuavaLeaf, 
          color: 'bg-brand-deepGreen/5' 
        },
        { 
          name: 'Peepal Leaf Powder', 
          category: 'Detox & Kidney Stone', 
          packSize: '70g', 
          dosage: 'Medicinal help',
          benefit: 'A traditional remedy for body detox and assisting in kidney stone reduction.',
          image: PeepalLeaf, 
          color: 'bg-brand-deepGreen/10' 
        }
      ]
    }
  ];

  return (
    <div className="py-24 bg-brand-cream">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <h2 className="text-4xl font-serif text-brand-charcoal">Comprehensive Product Portfolio</h2>
          <p className="text-brand-charcoal/60 leading-relaxed">
            Our nutrient-dense superfood powders are sun-dried and crafted without any preservatives to retain maximum nutritional integrity.
          </p>
        </div>

        {categories.map((cat, idx) => (
          <div key={idx} className="mb-24 last:mb-0">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-3xl font-serif text-brand-deepGreen">{cat.title}</h3>
                <div className="h-1 w-16 bg-brand-brown mt-2 opacity-30"></div>
              </div>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hidden sm:flex text-brand-brown text-sm font-semibold items-center hover:translate-x-1 transition-transform"
              >
                Inquire for Catalog <ArrowRight size={16} className="ml-1" />
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {cat.products.map((product, pIdx) => (
                <div 
                  key={pIdx} 
                  onClick={() => scrollToSection('contact')}
                  className="group relative bg-white rounded-3xl p-5 shadow-premium hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden border border-brand-brown/5 hover:border-brand-freshGreen/30 transform hover:-translate-y-2 flex flex-col h-full"
                >
                  <div className={`absolute inset-0 ${product.color} opacity-30 transition-opacity group-hover:opacity-70`}></div>
                  
                  <div className="relative z-10 space-y-5 flex flex-col h-full">
                    {/* Image */}
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-inner bg-brand-cream/20">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-grow space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] uppercase tracking-widest text-brand-freshGreen font-bold px-2 py-1 bg-brand-freshGreen/10 rounded">
                          {product.category}
                        </span>
                        <div className="flex items-center text-brand-brown/60 text-xs font-semibold">
                          <Weight size={14} className="mr-1" />
                          {product.packSize}
                        </div>
                      </div>
                      
                      <h4 className="text-xl font-serif text-brand-charcoal">{product.name}</h4>
                      
                      <p className="text-xs text-brand-charcoal/60 leading-relaxed h-14 overflow-hidden line-clamp-3">
                        {product.benefit}
                      </p>
                      
                      <div className="pt-3 border-t border-brand-brown/10 flex items-start space-x-2">
                        <Info size={14} className="text-brand-brown mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-brown uppercase tracking-tighter">Usage / Dosage</p>
                          <p className="text-xs text-brand-charcoal/70">{product.dosage}</p>
                        </div>
                      </div>
                    </div>
                    
                    <button className="w-full py-3 rounded-xl bg-brand-deepGreen text-brand-cream text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg mt-4">
                      Enquire Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-20 p-10 bg-brand-deepGreen rounded-[2rem] text-center text-brand-cream space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-serif">Looking for Bulk or Specific Requirements?</h3>
            <p className="max-w-xl mx-auto opacity-70">
              We provide customized packaging and bulk orders for wellness centers, pharmacies, and global distributors.
            </p>
            <button 
              onClick={() => scrollToSection('contact')}
              className="mt-6 bg-brand-cream text-brand-deepGreen px-10 py-4 rounded-full font-bold hover:bg-brand-brown hover:text-white transition-all duration-300 shadow-xl"
            >
              Request Full Product Sheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPortfolio;
