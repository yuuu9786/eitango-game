import React, { useState, useEffect, useCallback } from 'react';
import { fetchVocabulary } from './services/geminiService';
import { CardItem, Difficulty, GameState, VocabPair } from './types';
import { Card } from './components/Card';
import { Menu } from './components/Menu';
import { Victory } from './components/Victory';

// Helper to shuffle array
function shuffle<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [topic, setTopic] = useState<string>('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [loadingError, setLoadingError] = useState<string | null>(null);
  
  // Cache fetched vocab to allow "Play Again" without re-fetching
  const [cachedVocab, setCachedVocab] = useState<VocabPair[]>([]);

  const initGame = useCallback((vocab: VocabPair[]) => {
    const newCards: CardItem[] = [];
    
    vocab.forEach((pair, index) => {
      const pairId = `pair-${index}`;
      
      // English Card
      newCards.push({
        id: `card-${index}-en`,
        content: pair.english,
        type: 'english',
        pairId: pairId,
        isFlipped: false,
        isMatched: false
      });
      
      // Japanese Card
      newCards.push({
        id: `card-${index}-jp`,
        content: pair.japanese,
        type: 'japanese',
        pairId: pairId,
        isFlipped: false,
        isMatched: false
      });
    });

    setCards(shuffle(newCards));
    setFlippedIds([]);
    setMatchedIds([]);
    setMoves(0);
    setGameState(GameState.PLAYING);
  }, []);

  const handleStartGame = async (selectedTopic: string, selectedDifficulty: Difficulty) => {
    setTopic(selectedTopic);
    setDifficulty(selectedDifficulty);
    setGameState(GameState.LOADING);
    setLoadingError(null);

    try {
      const vocab = await fetchVocabulary(selectedTopic, selectedDifficulty);
      setCachedVocab(vocab);
      initGame(vocab);
    } catch (err) {
      setLoadingError("Failed to generate vocabulary. Please try a different topic or check your connection.");
      setGameState(GameState.ERROR);
    }
  };

  const handleRestart = () => {
    // Shuffle the same cards again
    initGame(cachedVocab);
  };

  const handleCardClick = (clickedCard: CardItem) => {
    // Prevent clicking if 2 cards already flipped or clicked card is matched/flipped
    if (flippedIds.length >= 2 || clickedCard.isMatched || clickedCard.isFlipped) return;

    // Flip the card
    const newCards = cards.map(c => 
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);
    
    const newFlippedIds = [...flippedIds, clickedCard.id];
    setFlippedIds(newFlippedIds);

    // Check for match
    if (newFlippedIds.length === 2) {
      setMoves(m => m + 1);
      const card1 = newCards.find(c => c.id === newFlippedIds[0]);
      const card2 = newCards.find(c => c.id === newFlippedIds[1]);

      if (card1 && card2 && card1.pairId === card2.pairId) {
        // Match found
        setMatchedIds(prev => [...prev, card1.pairId]);
        
        // Mark as matched visually
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === card1.id || c.id === card2.id) 
              ? { ...c, isMatched: true, isFlipped: true } 
              : c
          ));
          setFlippedIds([]); // Reset flipped for next turn
        }, 500);
      } else {
        // No match - unflip after delay
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === card1?.id || c.id === card2?.id) 
              ? { ...c, isFlipped: false } 
              : c
          ));
          setFlippedIds([]);
        }, 1200);
      }
    }
  };

  // Check victory condition
  useEffect(() => {
    if (gameState === GameState.PLAYING && matchedIds.length > 0 && matchedIds.length === difficulty) {
       setTimeout(() => setGameState(GameState.VICTORY), 600);
    }
  }, [matchedIds, difficulty, gameState]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setGameState(GameState.MENU)}>
             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">E</div>
             <span className="font-bold text-slate-800 text-lg hidden sm:block">Eigo Match</span>
          </div>

          {gameState === GameState.PLAYING && (
            <div className="flex items-center gap-6 text-sm font-medium">
              <div className="flex flex-col items-center sm:flex-row sm:gap-2">
                <span className="text-slate-400 text-xs sm:text-sm">Topic</span>
                <span className="text-indigo-600 max-w-[100px] truncate">{topic}</span>
              </div>
              <div className="flex flex-col items-center sm:flex-row sm:gap-2">
                <span className="text-slate-400 text-xs sm:text-sm">Moves</span>
                <span className="text-slate-800">{moves}</span>
              </div>
              <div className="flex flex-col items-center sm:flex-row sm:gap-2">
                <span className="text-slate-400 text-xs sm:text-sm">Pairs</span>
                <span className="text-slate-800">{matchedIds.length} / {difficulty}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 flex flex-col items-center justify-center">
        
        {/* MENU STATE */}
        {gameState === GameState.MENU && (
          <Menu onStart={handleStartGame} />
        )}

        {/* LOADING STATE */}
        {gameState === GameState.LOADING && (
          <div className="text-center p-8">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h2 className="text-xl font-bold text-slate-700">Generating Cards...</h2>
            <p className="text-slate-500 mt-2">Consulting Gemini AI for "{topic}" vocabulary.</p>
          </div>
        )}

        {/* ERROR STATE */}
        {gameState === GameState.ERROR && (
           <div className="bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md text-center">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-red-800 mb-2">Oops! Something went wrong.</h3>
              <p className="text-red-600 text-sm mb-6">{loadingError}</p>
              <button 
                onClick={() => setGameState(GameState.MENU)}
                className="px-6 py-2 bg-white border border-red-300 text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors"
              >
                Back to Menu
              </button>
           </div>
        )}

        {/* PLAYING / VICTORY STATE (Board visible) */}
        {(gameState === GameState.PLAYING || gameState === GameState.VICTORY) && (
          <div className={`grid gap-3 w-full transition-opacity duration-500 ${gameState === GameState.VICTORY ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}
               style={{
                 gridTemplateColumns: `repeat(${difficulty > 8 ? '4' : '4'}, minmax(0, 1fr))`, 
                 // Mobile adjustment handled by media queries if needed, but 4 cols usually works for cards
               }}>
            {cards.map(card => (
              <Card 
                key={card.id} 
                card={card} 
                onClick={handleCardClick}
                disabled={flippedIds.length >= 2} 
              />
            ))}
          </div>
        )}

        {/* VICTORY OVERLAY */}
        {gameState === GameState.VICTORY && (
          <Victory 
            moves={moves} 
            onRestart={handleRestart} 
            onMenu={() => setGameState(GameState.MENU)} 
          />
        )}

      </main>

      <footer className="py-6 text-center text-slate-400 text-xs">
         Powered by Gemini AI • React • Tailwind CSS
      </footer>
    </div>
  );
};

export default App;