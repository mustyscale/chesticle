
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2, Heart } from 'lucide-react';

const MemeWisdom: React.FC = () => {
  const [wisdom, setWisdom] = useState<string>("ASK THE CHESTICLE FOR PERKY SECRETS...");
  const [loading, setLoading] = useState(false);

  const getWisdom = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Give me a short, hilarious, and enthusiastic meme advice for a 'Chesticle' crypto coin. Use all caps. Keep it under 20 words. Focus on the theme of 'perky', 'bouncy', and 'staying uplifted' (related to boobs/chests). No gym/workout references.",
        config: {
            temperature: 0.9,
            topP: 0.95,
        }
      });
      setWisdom(response.text || "STAY PERKY OR STAY BROKE!");
    } catch (error) {
      setWisdom("ERROR: TOO MUCH GRAVITY. TRY AGAIN.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="wisdom" className="py-24 px-6 bg-yellow-400 text-black">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="font-bangers text-5xl md:text-7xl">CHESTICLE WISDOM</h2>
        
        <div className="min-h-[150px] flex items-center justify-center p-8 bg-black text-yellow-400 border-4 border-black sketch-border">
          <p className="font-bangers text-2xl md:text-4xl leading-tight">
            {loading ? <Loader2 className="animate-spin mx-auto w-12 h-12" /> : wisdom}
          </p>
        </div>

        <button 
          onClick={getWisdom}
          disabled={loading}
          className="group relative inline-flex items-center gap-3 bg-black text-yellow-400 px-10 py-4 font-bangers text-3xl rounded hover:scale-105 transition-transform disabled:opacity-50"
        >
          <Heart className="group-hover:scale-125 transition-transform fill-current" />
          GET PERKY
          <Sparkles />
        </button>
      </div>
    </section>
  );
};

export default MemeWisdom;