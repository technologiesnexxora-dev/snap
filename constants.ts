import { PromptStyle, Page } from './types';

export const NAV_ITEMS: { name: string; page: Page }[] = [
  { name: 'Home', page: 'Home' },
  { name: 'How It Works', page: 'HowToUse' },
  { name: 'FAQs', page: 'FAQs' },
];

export const PROMPT_STYLE_OPTIONS = [
  { value: PromptStyle.Technical, label: 'Technical' },
  { value: PromptStyle.Artistic, label: 'Artistic' },
  { value: PromptStyle.Poetic, label: 'Poetic' },
  { value: PromptStyle.JSON, label: 'JSON' },
];
