import { languages, LanguageInfo } from './languageDetection';

// Get all available languages for manual selection
export function getAllLanguages(): LanguageInfo[] {
  return languages;
}

// Get language by name
export function getLanguageByName(name: string): LanguageInfo | null {
  return languages.find(lang => lang.name === name) || null;
}
