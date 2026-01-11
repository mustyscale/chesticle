
import React from 'react';

const steps = [
  {
    title: "CREATE A WALLET",
    desc: "DOWNLOAD PHANTOM OR YOUR PREFERRED SOLANA WALLET. KEEP YOUR SEED PHRASE PRIVATE AND SECURE."
  },
  {
    title: "GET SOME SOL",
    desc: "BUY SOLANA ON AN EXCHANGE AND SEND IT TO YOUR WALLET. IT'S THE FOUNDATION FOR YOUR LIFT."
  },
  {
    title: "GO TO JUPITER",
    desc: "CONNECT TO JUP.AG OR RAYDIUM. SEARCH FOR $CHESTICLE USING THE OFFICIAL CA."
  },
  {
    title: "SWAP AND HOLD",
    desc: "SWAP SOL FOR $CHESTICLE. WATCH THE BOUNCE. HOLD FOR THE LIFT."
  }
];

const HowToBuy: React.FC = () => {
  return (
    <section id="how-to-buy" className="py-24 px-6 bg-white text-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bangers text-5xl md:text-7xl text-center mb-16 uppercase">HOW TO GET CHESTICLE</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-8 border-4 border-black sketch-border bg-yellow-400 transform transition-transform hover:-translate-y-2">
              <span className="absolute -top-6 -left-4 font-bangers text-6xl text-black opacity-20">0{idx + 1}</span>
              <h3 className="font-bangers text-3xl mb-4 underline">{step.title}</h3>
              <p className="font-bold text-lg leading-tight uppercase">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToBuy;
