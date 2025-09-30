export interface LanguageInfo {
  name: string;
  extension: string;
  keywords: string[];
  commentStart: string;
  commentEnd?: string;
}

export const languages: LanguageInfo[] = [
  {
    name: 'JavaScript',
    extension: 'js',
    keywords: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'import', 'export', 'class', 'async', 'await'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'TypeScript',
    extension: 'ts',
    keywords: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'import', 'export', 'class', 'async', 'await', 'interface', 'type', 'enum'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'Python',
    extension: 'py',
    keywords: ['def', 'class', 'if', 'else', 'elif', 'for', 'while', 'import', 'from', 'return', 'try', 'except', 'finally', 'with', 'as'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'Java',
    extension: 'java',
    keywords: ['public', 'private', 'protected', 'class', 'interface', 'extends', 'implements', 'static', 'final', 'if', 'else', 'for', 'while', 'return'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'C++',
    extension: 'cpp',
    keywords: ['#include', 'using', 'namespace', 'std', 'int', 'char', 'float', 'double', 'bool', 'void', 'class', 'struct', 'if', 'else', 'for', 'while', 'return'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'CSS',
    extension: 'css',
    keywords: ['@media', '@keyframes', '@import', 'margin', 'padding', 'border', 'background', 'color', 'font', 'display', 'position', 'flex', 'grid'],
    commentStart: '/*',
    commentEnd: '*/'
  },
  {
    name: 'HTML',
    extension: 'html',
    keywords: ['<!DOCTYPE', '<html', '<head', '<body', '<div', '<span', '<p', '<h1', '<h2', '<h3', '<img', '<a', '<button', '<input', '<form'],
    commentStart: '<!--',
    commentEnd: '-->'
  },
  {
    name: 'SQL',
    extension: 'sql',
    keywords: ['SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'ALTER', 'DROP', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'GROUP BY', 'ORDER BY'],
    commentStart: '--',
    commentEnd: ''
  },
  {
    name: 'Go',
    extension: 'go',
    keywords: ['package', 'import', 'func', 'var', 'const', 'type', 'struct', 'interface', 'if', 'else', 'for', 'range', 'return', 'go', 'defer'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'Rust',
    extension: 'rs',
    keywords: ['fn', 'let', 'mut', 'const', 'static', 'struct', 'enum', 'impl', 'trait', 'if', 'else', 'for', 'while', 'loop', 'match', 'return'],
    commentStart: '//',
    commentEnd: ''
  }
];

export function detectLanguage(code: string): LanguageInfo | null {
  if (!code.trim()) return null;

  const lines = code.split('\n');
  const firstLine = lines[0].trim();
  const secondLine = lines[1]?.trim() || '';

  // Check for specific patterns first
  if (firstLine.includes('<!DOCTYPE') || firstLine.includes('<html')) {
    return languages.find(lang => lang.name === 'HTML') || null;
  }

  if (firstLine.includes('package ') || secondLine.includes('import ')) {
    return languages.find(lang => lang.name === 'Go') || null;
  }

  if (firstLine.includes('#include') || firstLine.includes('using namespace')) {
    return languages.find(lang => lang.name === 'C++') || null;
  }

  if (firstLine.includes('SELECT') || firstLine.includes('INSERT') || firstLine.includes('CREATE')) {
    return languages.find(lang => lang.name === 'SQL') || null;
  }

  // Count keyword matches
  const keywordMatches = languages.map(lang => {
    const matches = lang.keywords.filter(keyword => 
      code.toLowerCase().includes(keyword.toLowerCase())
    ).length;
    return { lang, matches };
  });

  // Sort by number of matches and return the best match
  keywordMatches.sort((a, b) => b.matches - a.matches);
  
  return keywordMatches[0]?.matches > 0 ? keywordMatches[0].lang : null;
}

export function getLanguageColor(language: string): string {
  const colors: { [key: string]: string } = {
    'JavaScript': '#f7df1e',
    'TypeScript': '#3178c6',
    'Python': '#3776ab',
    'Java': '#ed8b00',
    'C++': '#00599c',
    'CSS': '#1572b6',
    'HTML': '#e34f26',
    'SQL': '#336791',
    'Go': '#00add8',
    'Rust': '#000000'
  };
  
  return colors[language] || '#666666';
}
