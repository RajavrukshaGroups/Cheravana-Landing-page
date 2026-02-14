
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import ProductPortfolio from './components/ProductPortfolio';
import USPSection from './components/USPSection';
import MarketOpportunity from './components/MarketOpportunity';
import QualityCertifications from './components/QualityCertifications';
import FounderStory from './components/FounderStory';
import MissionVision from './components/MissionVision';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <section id="home" className="scroll-mt-24"><Hero /></section>
        <section id="solution" className="scroll-mt-24"><ProblemSolution /></section>
        <section id="products" className="scroll-mt-24"><ProductPortfolio /></section>
        <section id="why-us" className="scroll-mt-24"><USPSection /></section>
        <section id="market" className="scroll-mt-24"><MarketOpportunity /></section>
        <section id="quality" className="scroll-mt-24"><QualityCertifications /></section>
        <section id="founders" className="scroll-mt-24"><FounderStory /></section>
        <section id="mission" className="scroll-mt-24"><MissionVision /></section>
      </main>
      <section id="contact" className="scroll-mt-24">
        <Footer />
      </section>
    </div>
  );
};

export default App;
