
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto text-center">
      <h2 className="font-bangers text-5xl md:text-7xl mb-12 underline decoration-wavy decoration-yellow-400">
        WHAT IS A CHESTICLE?
      </h2>
      <div className="space-y-8 font-bangers text-2xl md:text-3xl tracking-wide leading-relaxed">
        <p>
          WEN MOON? NAH, WEN BOUNCE? 
        </p>
        <p className="text-yellow-400">
          $CHESTICLE IS THE ULTIMATE SUPPORT FOR YOUR PORTFOLIO. WE DON'T DO GRAVITY. WE DON'T DO SAGGING. WE ONLY GO UP AND STAY PERKY.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="p-6 border-2 border-yellow-400 sketch-border hover:bg-yellow-400 hover:text-black transition-all">
            <h3 className="text-3xl mb-2">100% NATURAL</h3>
            <p className="text-xl">NO PADDING OR SILICONE JUST PURE GAINS</p>
          </div>
          <div className="p-6 border-2 border-yellow-400 sketch-border hover:bg-yellow-400 hover:text-black transition-all">
            <h3 className="text-3xl mb-2">MAX LIFT</h3>
            <p className="text-xl">UPWARD MOMENTUM ONLY NO SLUMPING ALLOWED</p>
          </div>
          <div className="p-6 border-2 border-yellow-400 sketch-border hover:bg-yellow-400 hover:text-black transition-all">
            <h3 className="text-3xl mb-2">FULL SUPPORT</h3>
            <p className="text-xl">HOLDING EACH OTHER UP SINCE MINT DAY</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
