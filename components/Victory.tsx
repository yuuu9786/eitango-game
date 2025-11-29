import React, { useEffect, useState } from 'react';

interface VictoryProps {
  moves: number;
  onRestart: () => void;
  onMenu: () => void;
}

export const Victory: React.FC<VictoryProps> = ({ moves, onRestart, onMenu }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Simple animation trigger
    const timer = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onMenu}></div>
      
      <div className={`relative bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl transform transition-all duration-700 ${show ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        
        <div className="mx-auto w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>

        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Splendid!</h2>
        <p className="text-slate-500 mb-8">You completed the deck in <strong className="text-indigo-600">{moves}</strong> moves.</p>

        <div className="space-y-3">
          <button 
            onClick={onRestart}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors"
          >
            Play Again (Same Words)
          </button>
          <button 
            onClick={onMenu}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors"
          >
            New Topic
          </button>
        </div>
      </div>
    </div>
  );
};