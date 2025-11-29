export interface VocabPair {
  english: string;
  japanese: string;
}

export interface CardItem {
  id: string;
  content: string;
  type: 'english' | 'japanese';
  pairId: string; // The ID shared by the matching pair
  isFlipped: boolean;
  isMatched: boolean;
}

export enum GameState {
  MENU = 'MENU',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  VICTORY = 'VICTORY',
  ERROR = 'ERROR'
}

export enum Difficulty {
  EASY = 6,   // 6 pairs (12 cards)
  MEDIUM = 8, // 8 pairs (16 cards)
  HARD = 12   // 12 pairs (24 cards)
}

export const TOPICS = [
  "Daily Life (日常)",
  "Travel (旅行)",
  "Business (ビジネス)",
  "Food (食事)",
  "Emotions (感情)",
  "Nature (自然)",
  "Technology (技術)"
];