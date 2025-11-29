import React, { useState } from 'react';
import { Difficulty, TOPICS } from '../types';

interface MenuProps {
  onStart: (topic: string, difficulty: Difficulty) => void;
}

export const Menu: React.FC<MenuProps> = ({ onStart }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [customTopic, setCustomTopic] = useState<string>('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTopic = customTopic.trim() ? customTopic.trim() : selectedTopic;
    onStart(finalTopic, difficulty);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
      <div className="bg-indigo-600 px-8 py-6 text-center">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Eigo Match</h1>
        <p className="text-indigo-200 mt-2 text-sm font-medium">Japanese-English Vocabulary Trainer</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {/* Topic Selection */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Topic</label>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {TOPICS.slice(0, 4).map(topic => (
              <button
                type="button"
                key={topic}
                onClick={() => { setSelectedTopic(topic); setCustomTopic(''); }}
                className={`text-xs sm:text-sm py-2 px-3 rounded-lg border transition-colors ${selectedTopic === topic && !customTopic ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-semibold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                {topic}
              </button>
            ))}
          </div>
          
          <div className="relative">
             <input
              type="text"
              placeholder="Or type any topic (e.g., 'Star Wars', 'Medical')"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              className="w-full pl-4 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none text-sm"
            />
            {customTopic && (
              <span className="absolute right-3 top-3.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
            )}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Difficulty</label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(Object.keys(Difficulty) as Array<keyof typeof Difficulty>).filter(k => isNaN(Number(k))).map((level) => {
               const val = Difficulty[level];
               const isSelected = difficulty === val;
               return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(val)}
                  className={`flex-1 py-2 text-sm rounded-lg font-medium transition-all duration-200 ${isSelected ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {level.charAt(0) + level.slice(1).toLowerCase()}
                </button>
               )
            })}
          </div>
          <p className="text-center text-xs text-slate-400 mt-2">
            {difficulty} Pairs / {difficulty * 2} Cards
          </p>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-transform active:scale-95"
        >
          Start Game
        </button>
      </form>
    </div>
  );
};