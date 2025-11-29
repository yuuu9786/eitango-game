import React from 'react';
import { CardItem } from '../types';

interface CardProps {
  card: CardItem;
  onClick: (card: CardItem) => void;
  disabled: boolean;
}

export const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card);
    }
  };

  // Dynamic class assignment for flip state
  const flipClass = card.isFlipped || card.isMatched ? "rotate-y-180" : "";
  
  // Visual style based on type (English vs Japanese) when flipped
  const contentStyle = card.type === 'english' 
    ? "bg-indigo-50 text-indigo-900 border-2 border-indigo-200" 
    : "bg-emerald-50 text-emerald-900 border-2 border-emerald-200";

  const matchedStyle = card.isMatched ? "opacity-50 grayscale" : "opacity-100 shadow-lg hover:shadow-xl";

  return (
    <div 
      className={`relative w-full h-24 sm:h-32 perspective-1000 cursor-pointer group ${matchedStyle} transition-all duration-500`}
      onClick={handleClick}
    >
      <div className={`relative w-full h-full text-center transition-transform duration-500 transform-style-3d ${flipClass}`}>
        
        {/* Card Back (Face Down) */}
        <div className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border-2 border-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
        </div>

        {/* Card Front (Face Up) */}
        <div className={`absolute w-full h-full backface-hidden rotate-y-180 rounded-xl flex items-center justify-center p-2 ${contentStyle}`}>
          <span className={`font-bold select-none ${card.type === 'japanese' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
            {card.content}
          </span>
          {card.isMatched && (
            <div className="absolute top-1 right-1">
              <div className="bg-green-500 rounded-full p-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};