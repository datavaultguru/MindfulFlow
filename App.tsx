
import React, { useState, useEffect } from 'react';
import { Sparkles, History, RotateCcw, BrainCircuit, Loader2, ArrowRight } from 'lucide-react';
import TripleEntry from './components/TripleEntry';
import MoodSlider from './components/MoodSlider';
import { analyzeJournalEntry } from './services/geminiService';
import { JournalEntry, Intention, StorageKeys } from './types';

const INITIAL_INTENTIONS: Intention[] = [
  { id: '1', text: '', completed: false },
  { id: '2', text: '', completed: false },
  { id: '3', text: '', completed: false },
];

const App: React.FC = () => {
  const [gratitude, setGratitude] = useState<string[]>(['', '', '']);
  const [flow, setFlow] = useState('');
  const [intentions, setIntentions] = useState<Intention[]>(INITIAL_INTENTIONS);
  const [mood, setMood] = useState(5);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [insight, setInsight] = useState<JournalEntry['aiInsight'] | null>(null);
  const [history, setHistory] = useState<JournalEntry[]>([]);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem(StorageKeys.CURRENT_DRAFT);
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        setGratitude(parsed.gratitude || ['', '', '']);
        setFlow(parsed.flow || '');
        setIntentions(parsed.intentions || INITIAL_INTENTIONS);
        setMood(parsed.mood || 5);
        setInsight(parsed.aiInsight || null);
      } catch (e) {
        console.error("Failed to parse saved draft", e);
      }
    }

    const savedHistory = localStorage.getItem(StorageKeys.JOURNAL_ENTRIES);
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save current draft to localStorage on every change
  useEffect(() => {
    const draft = { gratitude, flow, intentions, mood, aiInsight: insight };
    localStorage.setItem(StorageKeys.CURRENT_DRAFT, JSON.stringify(draft));
  }, [gratitude, flow, intentions, mood, insight]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      gratitude,
      flow,
      intentions,
      mood,
    };

    const aiResponse = await analyzeJournalEntry(entry);
    setInsight(aiResponse);
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    if (confirm("Reset current entry? This will clear all fields.")) {
      setGratitude(['', '', '']);
      setFlow('');
      setIntentions(INITIAL_INTENTIONS.map(i => ({ ...i })));
      setMood(5);
      setInsight(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A2F23] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#FDFCF8]/80 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A2F23] rounded-full flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold tracking-tight">MindfulFlow</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-50">Journaling Redefined</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleReset}
              className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-[#1A2F23]"
              title="Reset Entry"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button 
              className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-full hover:bg-stone-50 transition-colors font-medium text-sm"
            >
              <History className="w-4 h-4" />
              <span>History</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: The Journal */}
          <div className="lg:col-span-7">
            <div className="mb-10">
              <p className="text-stone-400 font-medium mb-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              <h2 className="text-4xl font-serif font-medium">How is your energy today?</h2>
            </div>

            <TripleEntry 
              gratitude={gratitude} 
              setGratitude={setGratitude}
              flow={flow} 
              setFlow={setFlow}
              intentions={intentions} 
              setIntentions={setIntentions}
            />
          </div>

          {/* Right Column: AI & Mood */}
          <div className="lg:col-span-5 space-y-8">
            <div className="sticky top-32 space-y-8">
              
              {/* Mood Tracker Card */}
              <div className="bg-white border border-stone-200 rounded-3xl p-8 shadow-sm">
                <MoodSlider value={mood} onChange={setMood} />
              </div>

              {/* AI Insights Card */}
              <div className="bg-[#1A2F23] text-[#FDFCF8] rounded-3xl p-8 shadow-xl shadow-stone-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <BrainCircuit className="w-24 h-24" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <h3 className="text-xl font-serif font-medium">Reflection Coach</h3>
                  </div>

                  {!insight && !isAnalyzing && (
                    <div className="space-y-4">
                      <p className="text-white/70 leading-relaxed font-light">
                        Once you've poured your thoughts into the journal, I can help you find patterns and growth opportunities.
                      </p>
                      <button 
                        onClick={handleAnalyze}
                        disabled={flow.length < 10}
                        className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-widest transition-all ${flow.length < 10 ? 'bg-white/10 text-white/30 cursor-not-allowed' : 'bg-white text-[#1A2F23] hover:bg-stone-100 hover:scale-[1.02]'}`}
                      >
                        {flow.length < 10 ? 'Write more to analyze' : 'Analyze My Day'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {isAnalyzing && (
                    <div className="flex flex-col items-center justify-center py-12 gap-4">
                      <Loader2 className="w-8 h-8 animate-spin text-amber-300" />
                      <p className="text-sm font-medium animate-pulse">Gathering insights from your day...</p>
                    </div>
                  )}

                  {insight && !isAnalyzing && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-amber-300 font-bold mb-2 block">The Vibe</span>
                        <p className="text-lg font-serif italic leading-relaxed">"{insight.moodSummary}"</p>
                      </div>
                      
                      <div className="pt-6 border-t border-white/10">
                        <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-bold mb-2 block">Growth Prompt</span>
                        <p className="text-lg leading-relaxed text-white/90">{insight.growthPrompt}</p>
                      </div>

                      <button 
                        onClick={handleAnalyze}
                        className="mt-4 text-xs font-medium text-amber-300 underline underline-offset-4 hover:text-amber-200 transition-colors"
                      >
                        Refresh analysis
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Encouragement Footer */}
              <div className="px-4 text-center">
                <p className="text-stone-400 text-sm italic">
                  "Progress is not a straight line, but a continuous flow."
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-stone-100 py-8 text-center text-stone-400 text-xs">
        <p>© {new Date().getFullYear()} MindfulFlow — Built for your well-being.</p>
      </footer>
    </div>
  );
};

export default App;
