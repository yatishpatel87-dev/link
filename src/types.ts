export type Platform = 'Gemini Canvas' | 'Google AI Studio' | 'Other AI Platform' | 'HTML App' | 'PWA' | 'Web Link';

export type Category = 
  | 'AI Tools'
  | 'Education Apps'
  | 'Games'
  | 'Teacher Tools'
  | 'Image Generator'
  | 'Video Generator'
  | 'Personal Apps'
  | 'Other Apps'
  | string;

export interface AppItem {
  id: string;
  name: string;
  url: string;
  platform: Platform;
  category: Category;
  prompt: string;
  logo: string; // Emoji, image URL, or gradient icon identifier
  isPublic: boolean;
  isFavorite: boolean;
  createdAt: string; // ISO date string
  updatedAt?: string;
  tags: string[];
  openCount: number;
  lastOpenedAt?: string;
}

export type Language = 'gu' | 'hi' | 'en'; // Gujarati (default), Hindi, English
export type ThemeMode = 'dark' | 'light';

export interface UserSettings {
  language: Language;
  theme: ThemeMode;
  storageMode: 'local' | 'firebase';
  customCategories: string[];
}
