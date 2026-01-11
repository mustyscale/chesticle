
import React, { useState } from 'react';
import { Copy, Check, ShoppingCart } from 'lucide-react';

const ChesticleLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* The "U" shape */}
    <path 
      d="M30 30C30 75 70 75 70 30" 
      stroke="#FACC15" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    {/* The "nipple" circle */}
    <circle 
      cx="50" 
      cy="45" 
      r="4" 
      stroke="#FACC15" 
      strokeWidth="3"
    />
  </svg>
);

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const contractAddress = "C79vjmQQk5gABeobb8hCWQJyq8e7waB9yB4DMTs7zfho";
  const buyLink = `https://jup.ag/swap/SOL-${contractAddress}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute text-yellow-400 opacity-50"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '40px',
              height: '40px',
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          >
            <ChesticleLogo />
          </div>
        ))}
      </div>

      <div className="relative z-10 space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="w-48 h-48 md:w-64 md:h-64 mx-auto border-4 border-yellow-400 rounded-lg rotate-3 flex items-center justify-center p-4 bg-black shadow-[0_0_50px_rgba(250,204,21,0.2)]">
          <div className="w-full h-full border-2 border-yellow-400 rounded-full flex items-center justify-center overflow-hidden">
             <ChesticleLogo className="w-3/4 h-3/4 scale-125 translate-y-2" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-bangers text-7xl md:text-[12rem] leading-none glow italic tracking-tighter">
            CHESTICLE
          </h1>
          <p className="font-bangers text-3xl md:text-5xl tracking-[0.2em] text-yellow-400/80 uppercase">
            THE PERKIEST COIN ON SOLANA
          </p>
        </div>

        <div className="flex flex-col gap-6 items-center">
          <div className="relative group max-w-xl mx-auto">
            <div className="absolute -inset-1 bg-yellow-400 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center gap-4 bg-yellow-400 text-black px-6 py-4 rounded-lg sketch-border">
              <code className="text-xs md:text-base font-bold break-all flex-grow">
                {contractAddress}
              </code>
              <button 
                onClick={handleCopy}
                className="p-2 hover:bg-black/10 rounded transition-colors"
                title="Copy CA"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
          </div>

          <a 
            href={buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black font-bangers text-3xl px-12 py-4 rounded shadow-[8px_8px_0px_0px_#FACC15] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-3"
          >
            <ShoppingCart /> BUY $CHESTICLE
          </a>
          
          <p className="font-bangers text-2xl animate-pulse">BOUNCE TO THE MOON</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
