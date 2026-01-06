
import React from 'react';

interface MoodSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const MoodSlider: React.FC<MoodSliderProps> = ({ value, onChange }) => {
  const getMoodColor = (mood: number) => {
    // 1 is Red, 5 is Amber, 10 is Gold
    const r = Math.floor(255 - (mood - 1) * 15);
    const g = Math.floor(50 + (mood - 1) * 20);
    const b = Math.floor(50 + (mood - 1) * 5);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const labels = [
    "Overwhelmed", "Low", "Meh", "Okay", "Stable", 
    "Good", "Great", "Inspired", "Joyful", "Radiant"
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end px-1">
        <span className="text-sm font-medium opacity-60">How do you feel?</span>
        <span className="text-2xl font-serif font-bold" style={{ color: getMoodColor(value) }}>
          {value}
        </span>
      </div>
      
      <div className="relative pt-1">
        <input
          type="range"
          min="1"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#1A2F23]"
          style={{
            background: `linear-gradient(to right, #EF4444, #F59E0B, #EAB308)`
          }}
        />
        <div className="flex justify-between mt-2">
          {labels.map((label, i) => (
            <div key={i} className={`flex flex-col items-center group`}>
              <div className={`w-1 h-1 rounded-full bg-stone-300 mb-1 ${value === i + 1 ? 'scale-150 bg-[#1A2F23]' : ''}`} />
              <span className={`text-[10px] uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity ${value === i + 1 ? 'opacity-100 font-bold' : ''}`}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodSlider;
