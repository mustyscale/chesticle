
import React from 'react';

const ChartSection: React.FC = () => {
  const chartUrl = "https://dexscreener.com/solana/C79vjmQQk5gABeobb8hCWQJyq8e7waB9yB4DMTs7zfho?embed=1&theme=dark";

  return (
    <section id="chart" className="py-24 px-6 max-w-6xl mx-auto text-center">
      <h2 className="font-bangers text-6xl md:text-8xl mb-12 glow italic tracking-tighter">
        REAL-TIME DATA
      </h2>
      
      <div className="relative bg-black rounded-3xl p-2 md:p-6 border-[6px] border-[#FACC15] shadow-[0_0_40px_rgba(250,204,21,0.3)]">
        <div className="w-full h-[600px] rounded-xl overflow-hidden bg-[#131722]">
          <iframe 
            src={chartUrl}
            className="w-full h-full border-0"
            title="Chesticle Chart"
          ></iframe>
        </div>
        
        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 font-bangers text-xl text-yellow-400">
          <p className="flex items-center gap-2">
            TRACKED BY <img src="https://dexscreener.com/favicon.ico" alt="DexScreener" className="w-6 h-6" /> DEX SCREENER
          </p>
          <a 
            href="https://dexscreener.com/solana/C79vjmQQk5gABeobb8hCWQJyq8e7waB9yB4DMTs7zfho" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline decoration-wavy hover:text-white transition-colors"
          >
            VIEW FULL SCREEN CHART
          </a>
        </div>
      </div>
    </section>
  );
};

export default ChartSection;
