
export enum PromptStyle {
  Technical = 'Technical',
  Poetic = 'Poetic',
  Artistic = 'Artistic',
  JSON = 'JSON',
}

export type Page = 'Home' | 'HowToUse' | 'FAQs';

export interface HistoryItem {
  id: string;
  imagePreview: string;
  prompt: string;
  style: PromptStyle;
  subject: string;
  negativePrompt: string;
  timestamp: string;
}
