export interface LanguageInfo {
  name: string;
  extension: string;
  keywords: string[];
  commentStart: string;
  commentEnd?: string;
  color?: string;
}

export const languages: LanguageInfo[] = [
  {
    name: 'JavaScript',
    extension: 'js',
    keywords: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'import', 'export', 'class', 'async', 'await', 'try', 'catch', 'finally', 'throw', 'new', 'this', 'super', 'extends', 'implements', 'interface', 'type', 'enum', 'switch', 'case', 'default', 'break', 'continue', 'do', 'in', 'of', 'with', 'typeof', 'instanceof', 'delete', 'void', 'null', 'undefined', 'true', 'false', 'NaN', 'Infinity'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'TypeScript',
    extension: 'ts',
    keywords: ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return', 'import', 'export', 'class', 'async', 'await', 'interface', 'type', 'enum', 'try', 'catch', 'finally', 'throw', 'new', 'this', 'super', 'extends', 'implements', 'switch', 'case', 'default', 'break', 'continue', 'do', 'in', 'of', 'with', 'typeof', 'instanceof', 'delete', 'void', 'null', 'undefined', 'true', 'false', 'NaN', 'Infinity', 'public', 'private', 'protected', 'static', 'readonly', 'abstract', 'declare', 'namespace', 'module', 'any', 'unknown', 'never', 'void', 'null', 'undefined', 'boolean', 'number', 'string', 'symbol', 'bigint', 'object'],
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
  },
  {
    name: 'PHP',
    extension: 'php',
    keywords: ['<?php', '<?=', 'function', 'class', 'if', 'else', 'foreach', 'for', 'while', 'return', 'echo', 'print', 'array', 'string', 'int', 'bool', 'true', 'false', 'null', 'public', 'private', 'protected', 'static', 'const', 'new', 'this', 'self', 'parent', 'extends', 'implements', 'interface', 'trait', 'namespace', 'use', 'require', 'include', 'require_once', 'include_once'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'Dockerfile',
    extension: 'dockerfile',
    keywords: ['FROM', 'RUN', 'CMD', 'LABEL', 'MAINTAINER', 'EXPOSE', 'ENV', 'ADD', 'COPY', 'ENTRYPOINT', 'VOLUME', 'USER', 'WORKDIR', 'ARG', 'ONBUILD', 'STOPSIGNAL', 'HEALTHCHECK', 'SHELL'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'Jenkinsfile',
    extension: 'jenkinsfile',
    keywords: ['pipeline', 'agent', 'stages', 'stage', 'steps', 'when', 'parallel', 'environment', 'parameters', 'tools', 'options', 'triggers', 'post', 'always', 'success', 'failure', 'unstable', 'changed', 'fixed', 'regression', 'aborted', 'cleanup', 'node', 'checkout', 'sh', 'bat', 'powershell', 'archiveArtifacts', 'publishTestResults', 'publishHTML'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'YAML',
    extension: 'yaml',
    keywords: ['apiVersion', 'kind', 'metadata', 'spec', 'template', 'containers', 'image', 'ports', 'env', 'resources', 'limits', 'requests', 'volumeMounts', 'volumes', 'configMap', 'secret', 'service', 'deployment', 'ingress', 'namespace', 'selector', 'labels', 'annotations'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'JSON',
    extension: 'json',
    keywords: ['{', '}', '[', ']', ':', ',', '"', 'true', 'false', 'null'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'XML',
    extension: 'xml',
    keywords: ['<?xml', 'version=', 'encoding=', '<!DOCTYPE', '<', '>', '</', '/>', 'xmlns', 'xmlns:xsi', 'xsi:schemaLocation'],
    commentStart: '<!--',
    commentEnd: '-->'
  },
  {
    name: 'Markdown',
    extension: 'md',
    keywords: ['#', '##', '###', '####', '#####', '######', '**', '*', '_', '`', '```', '~~', '[]', '()', '|', '-', '+', '1.', '2.', '3.'],
    commentStart: '<!--',
    commentEnd: '-->'
  },
  {
    name: 'Shell',
    extension: 'sh',
    keywords: ['#!/bin/bash', '#!/bin/sh', 'if', 'then', 'else', 'elif', 'fi', 'for', 'while', 'do', 'done', 'case', 'esac', 'function', 'return', 'echo', 'export', 'read', 'cd', 'ls', 'pwd', 'mkdir', 'rm', 'cp', 'mv', 'grep', 'awk', 'sed', 'curl', 'wget', 'chmod', 'chown'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'PowerShell',
    extension: 'ps1',
    keywords: ['function', 'param', 'if', 'else', 'foreach', 'for', 'while', 'do', 'switch', 'return', 'Write-Host', 'Write-Output', 'Write-Error', 'Write-Warning', 'Get-ChildItem', 'Set-Location', 'New-Item', 'Remove-Item', 'Copy-Item', 'Move-Item', 'Import-Module', 'Export-ModuleMember', 'param', 'begin', 'process', 'end'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'Ruby',
    extension: 'rb',
    keywords: ['def', 'end', 'class', 'module', 'if', 'else', 'elsif', 'unless', 'for', 'while', 'until', 'case', 'when', 'begin', 'rescue', 'ensure', 'yield', 'return', 'self', 'super', 'attr_reader', 'attr_writer', 'attr_accessor', 'require', 'include', 'extend', 'private', 'protected', 'public'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'Swift',
    extension: 'swift',
    keywords: ['import', 'class', 'struct', 'enum', 'protocol', 'extension', 'func', 'var', 'let', 'if', 'else', 'guard', 'for', 'while', 'switch', 'case', 'default', 'break', 'continue', 'return', 'self', 'super', 'init', 'deinit', 'override', 'final', 'static', 'mutating', 'private', 'public', 'internal', 'fileprivate', 'open'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'Kotlin',
    extension: 'kt',
    keywords: ['package', 'import', 'class', 'interface', 'object', 'fun', 'val', 'var', 'if', 'else', 'when', 'for', 'while', 'do', 'try', 'catch', 'finally', 'return', 'throw', 'this', 'super', 'init', 'constructor', 'private', 'protected', 'public', 'internal', 'open', 'final', 'abstract', 'override', 'companion', 'data', 'sealed'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'Scala',
    extension: 'scala',
    keywords: ['package', 'import', 'class', 'object', 'trait', 'def', 'val', 'var', 'if', 'else', 'for', 'while', 'match', 'case', 'yield', 'return', 'throw', 'try', 'catch', 'finally', 'extends', 'with', 'override', 'abstract', 'final', 'sealed', 'private', 'protected', 'implicit', 'lazy'],
    commentStart: '//',
    commentEnd: ''
  },
  {
    name: 'R',
    extension: 'r',
    keywords: ['function', 'if', 'else', 'for', 'while', 'repeat', 'break', 'next', 'return', 'library', 'require', 'install.packages', 'data.frame', 'list', 'matrix', 'vector', 'c', 'length', 'dim', 'names', 'colnames', 'rownames', 'head', 'tail', 'summary', 'plot', 'ggplot', 'lm', 'glm'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'MATLAB',
    extension: 'm',
    keywords: ['function', 'end', 'if', 'else', 'elseif', 'for', 'while', 'switch', 'case', 'otherwise', 'break', 'continue', 'return', 'global', 'persistent', 'clear', 'clc', 'close', 'hold', 'plot', 'figure', 'subplot', 'xlabel', 'ylabel', 'title', 'legend', 'grid', 'axis', 'zeros', 'ones', 'eye', 'rand', 'randn'],
    commentStart: '%',
    commentEnd: ''
  },
  {
    name: 'Lua',
    extension: 'lua',
    keywords: ['function', 'end', 'if', 'then', 'else', 'elseif', 'for', 'while', 'do', 'repeat', 'until', 'break', 'return', 'local', 'nil', 'true', 'false', 'and', 'or', 'not', 'require', 'module', 'package', 'table', 'string', 'math', 'io', 'os'],
    commentStart: '--',
    commentEnd: ''
  },
  {
    name: 'Perl',
    extension: 'pl',
    keywords: ['sub', 'my', 'our', 'local', 'if', 'else', 'elsif', 'unless', 'for', 'foreach', 'while', 'until', 'do', 'last', 'next', 'redo', 'return', 'package', 'use', 'require', 'import', 'print', 'say', 'chomp', 'split', 'join', 'map', 'grep', 'sort'],
    commentStart: '#',
    commentEnd: ''
  },
  {
    name: 'Haskell',
    extension: 'hs',
    keywords: ['module', 'import', 'where', 'let', 'in', 'if', 'then', 'else', 'case', 'of', 'do', 'return', 'data', 'type', 'class', 'instance', 'deriving', 'infix', 'infixl', 'infixr', '::', '->', '=>', '[]', 'Maybe', 'Either', 'IO', 'map', 'filter', 'foldl', 'foldr'],
    commentStart: '--',
    commentEnd: ''
  },
  {
    name: 'Clojure',
    extension: 'clj',
    keywords: ['defn', 'def', 'let', 'if', 'when', 'cond', 'case', 'loop', 'recur', 'for', 'doseq', 'do', 'fn', '->', '->>', 'map', 'filter', 'reduce', 'apply', 'partial', 'comp', 'str', 'keyword', 'symbol', 'vector', 'list', 'hash-map', 'set'],
    commentStart: ';',
    commentEnd: ''
  },
  {
    name: 'Elixir',
    extension: 'ex',
    keywords: ['defmodule', 'def', 'defp', 'defmacro', 'defmacrop', 'if', 'unless', 'cond', 'case', 'with', 'for', 'while', 'do', 'end', 'fn', '->', '|>', 'when', 'rescue', 'catch', 'after', 'import', 'alias', 'require', 'use', 'GenServer', 'Supervisor', 'Agent', 'Task'],
    commentStart: '#',
    commentEnd: ''
  }
];

export function detectLanguage(code: string): LanguageInfo | null {
  if (!code.trim()) return null;

  const lines = code.split('\n');
  const firstLine = lines[0].trim();
  const secondLine = lines[1]?.trim() || '';
  const codeLower = code.toLowerCase();

  // Check for specific patterns first (high priority)
  
  // Dockerfile detection
  if (firstLine.includes('FROM') || codeLower.includes('dockerfile')) {
    return languages.find(lang => lang.name === 'Dockerfile') || null;
  }

  // Jenkinsfile detection
  if (codeLower.includes('pipeline') || codeLower.includes('jenkinsfile')) {
    return languages.find(lang => lang.name === 'Jenkinsfile') || null;
  }

  // YAML detection
  if (firstLine.includes('apiVersion') || firstLine.includes('kind:') || codeLower.includes('yaml')) {
    return languages.find(lang => lang.name === 'YAML') || null;
  }

  // JSON detection - more specific patterns
  if ((code.trim().startsWith('{') && code.trim().endsWith('}')) || 
      (code.trim().startsWith('[') && code.trim().endsWith(']'))) {
    // Only detect as JSON if it looks like pure JSON (no function keywords, etc.)
    if (!codeLower.includes('function') && 
        !codeLower.includes('const ') && 
        !codeLower.includes('let ') && 
        !codeLower.includes('var ') &&
        !codeLower.includes('=>') &&
        !codeLower.includes('console.')) {
      return languages.find(lang => lang.name === 'JSON') || null;
    }
  }

  // XML detection
  if (firstLine.includes('<?xml') || firstLine.includes('<!DOCTYPE') || firstLine.includes('<html')) {
    return languages.find(lang => lang.name === 'XML') || null;
  }

  // HTML detection
  if (firstLine.includes('<!DOCTYPE') || firstLine.includes('<html')) {
    return languages.find(lang => lang.name === 'HTML') || null;
  }

  // PHP detection
  if (firstLine.includes('<?php') || firstLine.includes('<?=')) {
    return languages.find(lang => lang.name === 'PHP') || null;
  }

  // Shell script detection
  if (firstLine.startsWith('#!/bin/') || firstLine.startsWith('#!/usr/bin/')) {
    return languages.find(lang => lang.name === 'Shell') || null;
  }

  // PowerShell detection
  if (codeLower.includes('write-host') || codeLower.includes('get-childitem') || codeLower.includes('param(')) {
    return languages.find(lang => lang.name === 'PowerShell') || null;
  }

  // Go detection
  if (firstLine.includes('package ') || secondLine.includes('import ')) {
    return languages.find(lang => lang.name === 'Go') || null;
  }

  // C++ detection
  if (firstLine.includes('#include') || firstLine.includes('using namespace')) {
    return languages.find(lang => lang.name === 'C++') || null;
  }

  // SQL detection
  if (firstLine.includes('SELECT') || firstLine.includes('INSERT') || firstLine.includes('CREATE')) {
    return languages.find(lang => lang.name === 'SQL') || null;
  }

  // Markdown detection
  if (code.includes('# ') || code.includes('## ') || code.includes('**') || code.includes('```')) {
    return languages.find(lang => lang.name === 'Markdown') || null;
  }

  // MATLAB detection
  if (codeLower.includes('function') && codeLower.includes('end') && codeLower.includes('%')) {
    return languages.find(lang => lang.name === 'MATLAB') || null;
  }

  // R detection
  if (codeLower.includes('<-') || codeLower.includes('data.frame') || codeLower.includes('ggplot')) {
    return languages.find(lang => lang.name === 'R') || null;
  }

  // Lua detection
  if (codeLower.includes('local') && codeLower.includes('end') && code.includes('--')) {
    return languages.find(lang => lang.name === 'Lua') || null;
  }

  // Perl detection
  if (codeLower.includes('my ') && codeLower.includes('sub ') && code.includes('$')) {
    return languages.find(lang => lang.name === 'Perl') || null;
  }

  // Haskell detection
  if (codeLower.includes('module') && codeLower.includes('where') && code.includes('::')) {
    return languages.find(lang => lang.name === 'Haskell') || null;
  }

  // Clojure detection
  if (codeLower.includes('defn') && code.includes('(') && code.includes(')')) {
    return languages.find(lang => lang.name === 'Clojure') || null;
  }

  // Elixir detection
  if (codeLower.includes('defmodule') && codeLower.includes('def ') && code.includes('|>')) {
    return languages.find(lang => lang.name === 'Elixir') || null;
  }

  // Swift detection
  if (codeLower.includes('import') && codeLower.includes('func') && codeLower.includes('var')) {
    return languages.find(lang => lang.name === 'Swift') || null;
  }

  // Kotlin detection
  if (codeLower.includes('fun ') && codeLower.includes('val ') && codeLower.includes('var ')) {
    return languages.find(lang => lang.name === 'Kotlin') || null;
  }

  // Scala detection
  if (codeLower.includes('object ') && codeLower.includes('def ') && codeLower.includes('val ')) {
    return languages.find(lang => lang.name === 'Scala') || null;
  }

  // Ruby detection
  if (codeLower.includes('def ') && codeLower.includes('end') && code.includes('#')) {
    return languages.find(lang => lang.name === 'Ruby') || null;
  }

  // TypeScript vs JavaScript detection
  const hasTypeAnnotations = code.includes(':') && (code.includes('interface') || code.includes('type ') || code.includes('<'));
  if (hasTypeAnnotations) {
    return languages.find(lang => lang.name === 'TypeScript') || null;
  }

  // Count keyword matches for remaining languages
  const keywordMatches = languages.map(lang => {
    const matches = lang.keywords.filter(keyword => 
      codeLower.includes(keyword.toLowerCase())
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
    'Rust': '#000000',
    'PHP': '#777bb4',
    'Dockerfile': '#2496ed',
    'Jenkinsfile': '#d24939',
    'YAML': '#cb171e',
    'JSON': '#000000',
    'XML': '#005f9f',
    'Markdown': '#083fa1',
    'Shell': '#89e051',
    'PowerShell': '#012456',
    'Ruby': '#cc342d',
    'Swift': '#fa7343',
    'Kotlin': '#7f52ff',
    'Scala': '#dc322f',
    'R': '#276dc3',
    'MATLAB': '#e16737',
    'Lua': '#000080',
    'Perl': '#39457e',
    'Haskell': '#5d4f85',
    'Clojure': '#5881d8',
    'Elixir': '#4e2a8e'
  };
  
  return colors[language] || '#666666';
}
