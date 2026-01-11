
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Tokenomics from './components/Tokenomics';
import HowToBuy from './components/HowToBuy';
import ChartSection from './components/ChartSection';
import DrawingSection from './components/DrawingSection';
import MemeWisdom from './components/MemeWisdom';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-yellow-400 selection:text-black">
      <Navbar />
      
      <main className="flex-grow pt-16">
        <Marquee />
        <Hero />
        <About />
        <ChartSection />
        <MemeWisdom />
        <DrawingSection />
        <Tokenomics />
        <HowToBuy />
      </main>

      <Footer />
    </div>
  );
};

export default App;