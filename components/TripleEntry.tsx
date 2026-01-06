
import React from 'react';
import { Heart, Feather, Target, CheckCircle2, Circle } from 'lucide-react';
import { Intention } from '../types';

interface TripleEntryProps {
  gratitude: string[];
  setGratitude: (val: string[]) => void;
  flow: string;
  setFlow: (val: string) => void;
  intentions: Intention[];
  setIntentions: (val: Intention[]) => void;
}

const TripleEntry: React.FC<TripleEntryProps> = ({
  gratitude, setGratitude,
  flow, setFlow,
  intentions, setIntentions
}) => {

  const handleGratitudeChange = (index: number, value: string) => {
    const newGratitude = [...gratitude];
    newGratitude[index] = value;
    setGratitude(newGratitude);
  };

  const handleIntentionChange = (index: number, value: string) => {
    const newIntentions = [...intentions];
    newIntentions[index].text = value;
    setIntentions(newIntentions);
  };

  const toggleIntention = (index: number) => {
    const newIntentions = [...intentions];
    newIntentions[index].completed = !newIntentions[index].completed;
    setIntentions(newIntentions);
  };

  return (
    <div className="space-y-12">
      {/* Gratitude Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 text-[#1A2F23]">
          <Heart className="w-5 h-5 text-rose-400" />
          <h2 className="text-xl font-serif font-semibold">Gratitude</h2>
        </div>
        <div className="space-y-3">
          {gratitude.map((item, i) => (
            <div key={i} className="group flex items-center gap-4 bg-white/50 border border-stone-200 rounded-xl px-4 py-3 focus-within:border-[#1A2F23] focus-within:bg-white transition-all shadow-sm">
              <span className="text-stone-300 font-serif italic text-lg">{i + 1}.</span>
              <input
                type="text"
                placeholder="Today, I am grateful for..."
                value={item}
                onChange={(e) => handleGratitudeChange(i, e.target.value)}
                className="w-full bg-transparent outline-none text-[#1A2F23] placeholder:text-stone-400 font-medium"
              />
            </div>
          ))}
        </div>
      </section>

      {/* The Flow Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 text-[#1A2F23]">
          <Feather className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-serif font-semibold">The Flow</h2>
        </div>
        <div className="bg-white/50 border border-stone-200 rounded-2xl p-6 focus-within:border-[#1A2F23] focus-within:bg-white transition-all shadow-sm">
          <textarea
            value={flow}
            onChange={(e) => setFlow(e.target.value)}
            placeholder="What's on your mind? Let the thoughts pour out..."
            className="w-full min-h-[250px] bg-transparent outline-none resize-none text-lg leading-relaxed placeholder:text-stone-400"
          />
          <div className="flex justify-end mt-2">
            <span className="text-xs text-stone-400 uppercase tracking-widest">Free writing area</span>
          </div>
        </div>
      </section>

      {/* Intentions Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 text-[#1A2F23]">
          <Target className="w-5 h-5 text-amber-500" />
          <h2 className="text-xl font-serif font-semibold">Daily Intentions</h2>
        </div>
        <div className="space-y-3">
          {intentions.map((item, i) => (
            <div key={item.id} className={`flex items-center gap-3 p-4 border rounded-xl transition-all ${item.completed ? 'bg-stone-50 border-stone-200' : 'bg-white/50 border-stone-200 shadow-sm'}`}>
              <button 
                onClick={() => toggleIntention(i)}
                className="text-[#1A2F23] hover:scale-110 transition-transform"
              >
                {item.completed ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : <Circle className="w-6 h-6 text-stone-300" />}
              </button>
              <input
                type="text"
                placeholder="Main goal for today..."
                value={item.text}
                onChange={(e) => handleIntentionChange(i, e.target.value)}
                className={`w-full bg-transparent outline-none text-[#1A2F23] font-medium transition-all ${item.completed ? 'line-through opacity-40' : ''}`}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TripleEntry;
