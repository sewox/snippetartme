import { LanguageInfo } from './languageDetection';

export interface HighlightedToken {
  text: string;
  type: 'keyword' | 'string' | 'comment' | 'number' | 'operator' | 'normal';
  color: string;
}

export function highlightCode(code: string, language: LanguageInfo): HighlightedToken[] {
  const tokens: HighlightedToken[] = [];
  const lines = code.split('\n');
  
  for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    const line = lines[lineIndex];
    
    if (lineIndex > 0) {
      tokens.push({ text: '\n', type: 'normal', color: '#ffffff' });
    }
    
    let currentIndex = 0;
    
    // Check for comments first
    const commentIndex = line.indexOf(language.commentStart);
    if (commentIndex !== -1) {
      // Add text before comment
      if (commentIndex > 0) {
        const beforeComment = line.substring(0, commentIndex);
        tokens.push(...highlightLine(beforeComment, language));
      }
      
      // Add comment
      const commentText = line.substring(commentIndex);
      tokens.push({ text: commentText, type: 'comment', color: '#6a9955' });
    } else {
      // No comment, highlight the whole line
      tokens.push(...highlightLine(line, language));
    }
  }
  
  return tokens;
}

function highlightLine(line: string, language: LanguageInfo): HighlightedToken[] {
  const tokens: HighlightedToken[] = [];
  const words = line.split(/(\s+|[{}();,=+\-*/<>!&|])/);
  
  for (const word of words) {
    if (!word) continue;
    
    if (/\s/.test(word)) {
      // Whitespace
      tokens.push({ text: word, type: 'normal', color: '#ffffff' });
    } else if (language.keywords.includes(word)) {
      // Keyword
      tokens.push({ text: word, type: 'keyword', color: '#569cd6' });
    } else if (word.startsWith('"') && word.endsWith('"')) {
      // String literal
      tokens.push({ text: word, type: 'string', color: '#ce9178' });
    } else if (word.startsWith("'") && word.endsWith("'")) {
      // String literal
      tokens.push({ text: word, type: 'string', color: '#ce9178' });
    } else if (/^\d+$/.test(word)) {
      // Number
      tokens.push({ text: word, type: 'number', color: '#b5cea8' });
    } else if (/^[{}();,=+\-*/<>!&|]+$/.test(word)) {
      // Operator
      tokens.push({ text: word, type: 'operator', color: '#d4d4d4' });
    } else {
      // Normal text
      tokens.push({ text: word, type: 'normal', color: '#ffffff' });
    }
  }
  
  return tokens;
}

export function getTokenColor(token: HighlightedToken): string {
  return token.color;
}
