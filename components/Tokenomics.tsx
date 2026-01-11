
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'LIQUIDITY BURNED', value: 90 },
  { name: 'LACE & SILK FUND', value: 5 },
  { name: 'MARKETING LIFT', value: 5 },
];

const COLORS = ['#FACC15', '#ffffff', '#666666'];

const Tokenomics: React.FC = () => {
  return (
    <section id="chest-lab" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="font-bangers text-5xl md:text-7xl text-center mb-16 italic uppercase">CHESTICLE-NOMICS</h2>
      
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
                stroke="#000"
                strokeWidth={5}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '1px solid #FACC15', fontFamily: 'Bangers' }}
                itemStyle={{ color: '#FACC15' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-6 font-bangers text-2xl">
          <div className="flex justify-between items-center border-b-2 border-yellow-400 pb-2">
            <span>TOTAL SUPPLY</span>
            <span className="text-white">1,000,000,000</span>
          </div>
          <div className="flex justify-between items-center border-b-2 border-yellow-400 pb-2">
            <span>LP STATUS</span>
            <span className="text-white">BURNED FOR MAXIMUM PERK</span>
          </div>
          <div className="flex justify-between items-center border-b-2 border-yellow-400 pb-2">
            <span>TAX</span>
            <span className="text-white">0/0 (ALL NATURAL)</span>
          </div>
          <div className="flex justify-between items-center border-b-2 border-yellow-400 pb-2">
            <span>OWNERSHIP</span>
            <span className="text-white">FREELY RENOUNCED</span>
          </div>
          <p className="text-yellow-400/60 text-sm mt-8 italic">
            *WARNING: HOLDING $CHESTICLE MAY CAUSE SUDDEN INVOLUNTARY UPLIFT IN MOOD AND ASSETS.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
