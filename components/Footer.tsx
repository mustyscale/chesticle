
import React from 'react';

const ChesticleLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 30C30 75 70 75 70 30" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="50" cy="45" r="5" stroke="currentColor" strokeWidth="4"/>
  </svg>
);

const XIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.486 3.24H4.298l13.31 17.41z" />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t-2 border-yellow-400/20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 border border-yellow-400 rounded-full flex items-center justify-center text-yellow-400 p-0.5">
            <ChesticleLogo />
          </div>
          <span className="font-bangers text-2xl tracking-widest text-yellow-400">CHESTICLE</span>
        </div>

        <div className="flex items-center gap-8">
          <a 
            href="https://x.com/i/communities/2010021634862698930" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white transition-colors"
            aria-label="Follow on X"
          >
            <XIcon size={32} />
          </a>
        </div>

        <p className="font-bangers text-xl text-yellow-400/50 text-center md:text-right">
          © 2026 CHESTICLE COIN. NOT FINANCIAL ADVICE. <br/>
          STAY PERKY, FRIENDS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
