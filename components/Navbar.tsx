
import React from 'react';

const ChesticleLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 30C30 75 70 75 70 30" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="50" cy="45" r="5" stroke="currentColor" strokeWidth="4"/>
  </svg>
);

const Navbar: React.FC = () => {
  const buyLink = "https://jup.ag/swap/SOL-C79vjmQQk5gABeobb8hCWQJyq8e7waB9yB4DMTs7zfho";

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else if (id === 'top') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md py-4 px-6 border-b border-yellow-400/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, 'top')}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 border-2 border-yellow-400 rounded-full flex items-center justify-center text-yellow-400 p-1 group-hover:scale-110 transition-transform">
            <ChesticleLogo />
          </div>
          <span className="font-bangers text-3xl tracking-widest text-yellow-400">CHESTICLE</span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-bangers text-lg tracking-wider">
          <a 
            href="#about" 
            onClick={(e) => scrollToSection(e, 'about')}
            className="hover:text-white transition-colors"
          >
            ABOUT
          </a>
          <a 
            href="#chart" 
            onClick={(e) => scrollToSection(e, 'chart')}
            className="hover:text-white transition-colors"
          >
            CHART
          </a>
          <a 
            href="#draw" 
            onClick={(e) => scrollToSection(e, 'draw')}
            className="hover:text-white transition-colors"
          >
            DRAW
          </a>
          <a 
            href="#how-to-buy" 
            onClick={(e) => scrollToSection(e, 'how-to-buy')}
            className="hover:text-white transition-colors"
          >
            HOW-TO-BUY
          </a>
        </div>

        <a 
          href={buyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 text-black px-6 py-1 rounded shadow-[4px_4px_0px_0px_rgba(255,255,255,0.4)] font-bangers text-xl hover:translate-y-1 hover:shadow-none transition-all"
        >
          BUY
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
