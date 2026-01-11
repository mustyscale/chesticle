
import React from 'react';

const Marquee: React.FC = () => {
  const text = "CHESTICLES ALWAYS BOUNCE - TICKER IS $CHESTICLE - STAY PERKY FRIENDS - SUPPORT YOUR LOCAL CHESTICLE - ";
  
  return (
    <div className="bg-yellow-400 text-black py-2 overflow-hidden whitespace-nowrap border-y-2 border-black sticky top-16 z-40">
      <div className="inline-block animate-marquee font-bangers text-2xl">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-4">{text}</span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
