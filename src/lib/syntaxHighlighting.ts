import { LanguageInfo } from './languageDetection';

export interface HighlightedToken {
  text: string;
  type: 'keyword' | 'string' | 'comment' | 'number' | 'operator' | 'normal' | 'function' | 'identifier' | 'whitespace';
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
    
    // Advanced syntax highlighting for each line
    tokens.push(...highlightLineAdvanced(line, language));
  }
  
  return tokens;
}

function highlightLineAdvanced(line: string, language: LanguageInfo): HighlightedToken[] {
  const tokens: HighlightedToken[] = [];
  
  // First, check for comments (highest priority)
  const commentStart = line.indexOf(language.commentStart);
  if (commentStart !== -1) {
    // Process code before comment
    const codeBeforeComment = line.substring(0, commentStart);
    tokens.push(...parseCodeSegment(codeBeforeComment, language));
    
    // Add comment
    const commentText = line.substring(commentStart);
    tokens.push({ text: commentText, type: 'comment', color: '#6a9955' });
    return tokens;
  }
  
  // No comment, parse the entire line
  tokens.push(...parseCodeSegment(line, language));
  return tokens;
}

function parseCodeSegment(segment: string, language: LanguageInfo): HighlightedToken[] {
  const tokens: HighlightedToken[] = [];
  let currentIndex = 0;
  
  // Define regex patterns for different token types
  const patterns = [
    // Strings (double quotes)
    { regex: /^"([^"\\]|\\.)*"/, type: 'string', color: '#ce9178' },
    // Strings (single quotes)
    { regex: /^'([^'\\]|\\.)*'/, type: 'string', color: '#ce9178' },
    // Template literals (backticks)
    { regex: /^`([^`\\]|\\.)*`/, type: 'string', color: '#ce9178' },
    // Numbers (integers and floats)
    { regex: /^\d+(\.\d+)?([eE][+-]?\d+)?/, type: 'number', color: '#b5cea8' },
    // Keywords
    { regex: new RegExp(`^(${language.keywords.join('|')})\\b`), type: 'keyword', color: '#569cd6' },
    // Function calls (identifier followed by parenthesis)
    { regex: /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(/, type: 'function', color: '#dcdcaa' },
    // Identifiers (variables, properties)
    { regex: /^[a-zA-Z_$][a-zA-Z0-9_$]*/, type: 'identifier', color: '#9cdcfe' },
    // Operators and punctuation
    { regex: /^[{}();,=+\-*/<>!&|\[\]\.]+/, type: 'operator', color: '#d4d4d4' },
    // Whitespace
    { regex: /^\s+/, type: 'whitespace', color: '#ffffff' }
  ];
  
  while (currentIndex < segment.length) {
    let matched = false;
    
    for (const pattern of patterns) {
      const match = segment.substring(currentIndex).match(pattern.regex);
      if (match) {
        const text = match[0];
        tokens.push({ 
          text, 
          type: pattern.type as any, 
          color: pattern.color 
        });
        currentIndex += text.length;
        matched = true;
        break;
      }
    }
    
    if (!matched) {
      // Fallback for unmatched characters
      tokens.push({ 
        text: segment[currentIndex], 
        type: 'normal', 
        color: '#ffffff' 
      });
      currentIndex++;
    }
  }
  
  return tokens;
}

// Legacy function for backward compatibility
function highlightLine(line: string, language: LanguageInfo): HighlightedToken[] {
  return parseCodeSegment(line, language);
}

export function getTokenColor(token: HighlightedToken): string {
  return token.color;
}
