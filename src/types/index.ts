// Emotion detection types and interfaces
export type EmotionType = 
  | 'happy' 
  | 'sad' 
  | 'angry' 
  | 'stressed' 
  | 'excited' 
  | 'neutral'
  | 'fear'
  | 'surprise'
  | 'disgust'
  | 'love'
  | 'jealousy'
  | 'guilt'
  | 'shame'
  | 'pride'
  | 'gratitude'
  | 'hope'
  | 'disappointment'
  | 'relief'
  | 'nostalgia'
  | 'loneliness'
  | 'confusion'
  | 'curiosity'
  | 'boredom'
  | 'contentment'
  | 'frustration'
  | 'embarrassment'
  | 'envy'
  | 'sympathy'
  | 'empathy'
  | 'compassion';

export interface EmotionPrediction {
  emotion: EmotionType;
  confidence: number;
  modality: 'text' | 'voice' | 'facial';
}

export interface FusedEmotion {
  emotion: EmotionType;
  confidence: number;
  textConfidence?: number;
  voiceConfidence?: number;
  facialConfidence?: number;
  timestamp: Date;
}

export interface JournalEntry {
  id: string;
  content: string;
  emotion: EmotionType;
  confidence: number;
  timestamp: Date;
  userId: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  gender?: 'male' | 'female' | 'other';
  age?: number;
  createdAt: Date;
}

// Language types
export type Language = 'en' | 'kn' | 'hi' | 'ta' | 'te' | 'ml' | 'bn' | 'gu' | 'mr' | 'or' | 'pa' | 'as';

export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, params?: Record<string, string>) => string;
}

// Translation result interface
export interface TranslationResult {
  originalText: string;
  detectedLanguage: string;
  translatedText: string;
}

// Emotion detection result interface
export interface EmotionResult {
  emotion: EmotionType;
  confidence: number;
  modality: 'text' | 'voice' | 'facial';
  timestamp: Date;
  originalText?: string;
  translatedText?: string;
}