'use client';

import { useState } from 'react';
import CodeCanvas from '@/components/CodeCanvas';
import { getAllLanguages, getLanguageByName } from '@/lib/advancedLanguageDetection';
import { detectLanguage } from '@/lib/languageDetection';

// Code beautify function
function beautifyCode(code: string): string {
  if (!code.trim()) return code;
  
  // First, normalize line endings and clean up
  let beautified = code
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  
  // If it's already multi-line, just fix indentation
  if (beautified.includes('\n')) {
    return fixIndentation(beautified);
  }
  
  // If it's a single line, we need to add line breaks
  return addLineBreaks(beautified);
}

function addLineBreaks(code: string): string {
  let result = code;
  
  // More aggressive line break insertion
  result = result
    // Add line breaks after semicolons
    .replace(/(;)/g, '$1\n')
    // Add line breaks before closing braces
    .replace(/(\})/g, '\n$1')
    // Add line breaks after opening braces
    .replace(/(\{)/g, '$1\n')
    // Add line breaks before closing brackets
    .replace(/(\])/g, '\n$1')
    // Add line breaks after opening brackets
    .replace(/(\[)/g, '$1\n')
    // Add line breaks before closing parentheses (but not in function calls)
    .replace(/(\))(?!\s*[\.\[\(])/g, '\n$1')
    // Add line breaks after opening parentheses (but not in function calls)
    .replace(/(\()/g, '$1\n')
    // Add line breaks after commas in object/array literals
    .replace(/(,)/g, '$1\n')
    // Add line breaks after arrow functions
    .replace(/(=>)/g, '$1\n')
    // Add line breaks after keywords
    .replace(/(\bconst\b|\blet\b|\bvar\b|\bfunction\b|\breturn\b|\bif\b|\belse\b|\bfor\b|\bwhile\b)/g, '$1\n');
  
  // Clean up multiple newlines and trim
  result = result.replace(/\n{2,}/g, '\n').trim();
  
  return fixIndentation(result);
}

function fixIndentation(code: string): string {
  const lines = code.split('\n');
  const fixedLines: string[] = [];
  let indentLevel = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Skip empty lines but preserve them
    if (!line) {
      fixedLines.push('');
      continue;
    }
    
    // Decrease indent for closing braces/brackets
    if (line.startsWith('}') || line.startsWith(']') || line.startsWith(')')) {
      indentLevel = Math.max(0, indentLevel - 1);
    }
    
    // Add proper indentation
    const indent = '  '.repeat(indentLevel);
    fixedLines.push(indent + line);
    
    // Increase indent for opening braces/brackets
    if (line.endsWith('{') || line.endsWith('[') || line.endsWith('(')) {
      indentLevel++;
    }
  }
  
  return fixedLines.join('\n');
}

export default function Home() {
  const [code, setCode] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('dark');
  const [selectedSize, setSelectedSize] = useState('standard');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');
  const [autoDetectLanguage, setAutoDetectLanguage] = useState(true);

  const themes = {
    dark: {
      background: '#1a1a1a',
      text: '#ffffff',
      accent: '#00ff88'
    },
    light: {
      background: '#ffffff',
      text: '#000000',
      accent: '#0066cc'
    },
    monokai: {
      background: '#272822',
      text: '#f8f8f2',
      accent: '#a6e22e'
    },
    ocean: {
      background: '#0f172a',
      text: '#e2e8f0',
      accent: '#06b6d4'
    },
    sunset: {
      background: '#1e1b4b',
      text: '#fbbf24',
      accent: '#f97316'
    }
  };

  const currentTheme = themes[selectedTheme as keyof typeof themes];
  
  // Get detected language
  const detectedLanguage = autoDetectLanguage ? detectLanguage(code) : null;
  const finalLanguage = autoDetectLanguage ? detectedLanguage : getLanguageByName(selectedLanguage);
  
  // Get all available languages for dropdown
  const allLanguages = getAllLanguages();

  const sizes = {
    twitter: { width: 1200, height: 675, maxLines: 25, label: 'Twitter (1200x675)' },
    linkedin: { width: 1200, height: 627, maxLines: 25, label: 'LinkedIn (1200x627)' },
    standard: { width: 800, height: 600, maxLines: 20, label: 'Standart (800x600)' },
    square: { width: 600, height: 600, maxLines: 15, label: 'Kare (600x600)' },
    wide: { width: 1200, height: 400, maxLines: 12, label: 'Geniş (1200x400)' }
  };

  const currentSize = sizes[selectedSize as keyof typeof sizes];
  const totalLines = code.split('\n').length;
  const isCodeTooLong = totalLines > currentSize.maxLines;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              SnippetArtMe
            </h1>
            <p className="text-gray-600">
              Kod parçacıklarını estetik görsellere dönüştür
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Code Input */}
          <div className="space-y-6">
            {/* Code Input */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                  Kod Parçacığınızı Yapıştırın
                </label>
                <span className={`text-xs font-medium ${isCodeTooLong ? 'text-red-600' : 'text-gray-500'}`}>
                  {totalLines} / {currentSize.maxLines} satır
                </span>
              </div>
              {isCodeTooLong && (
                <div className="mb-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                  ⚠️ Kod çok uzun! İlk {currentSize.maxLines} satır gösterilecek.
                </div>
              )}
              <textarea
                id="code"
                value={code}
                onChange={(e) => {
                  const newCode = e.target.value;
                  setCode(newCode);
                  
                  // Auto-beautify the input after a short delay
                  setTimeout(() => {
                    if (newCode.trim()) {
                      const beautified = beautifyCode(newCode);
                      if (beautified !== newCode) {
                        setCode(beautified);
                      }
                    }
                  }, 1000);
                }}
                placeholder="Kod parçacığınızı buraya yapıştırın..."
                className="w-full h-64 p-4 border border-gray-300 rounded-md font-mono text-sm text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                style={{ color: '#111827' }}
              />
            </div>

            {/* Language Selector */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                🔍 Dil Seçimi
              </label>
              
              {/* Auto-detect toggle */}
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="autoDetect"
                  checked={autoDetectLanguage}
                  onChange={(e) => setAutoDetectLanguage(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="autoDetect" className="ml-2 text-sm text-gray-700">
                  Otomatik dil algılama
                </label>
              </div>

              {/* Manual language selector */}
              {!autoDetectLanguage && (
                <div className="mb-4">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Dil seçin...</option>
                    {allLanguages.map((lang) => (
                      <option key={lang.name} value={lang.name}>
                        {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Detected language display */}
              {autoDetectLanguage && finalLanguage && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-blue-700">
                      Algılanan dil:
                    </span>
                    <span 
                      className="ml-2 px-2 py-1 text-xs font-medium text-white rounded-full"
                      style={{ backgroundColor: finalLanguage.color || '#666' }}
                    >
                      {finalLanguage.name}
                    </span>
                  </div>
                </div>
              )}

              {/* No language detected */}
              {autoDetectLanguage && !finalLanguage && code.trim() && (
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center">
                    <span className="text-sm text-yellow-700">
                      Dil algılanamadı. Manuel seçim yapabilirsiniz.
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Selector */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                🎨 Tema Seçin
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Object.entries(themes).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTheme(key)}
                    className={`group relative p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                      selectedTheme === key
                        ? 'border-blue-500 ring-2 ring-blue-200 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    {/* Tema önizleme renkleri */}
                    <div className="flex justify-center space-x-1 mb-3">
                      <div 
                        className="w-4 h-4 rounded-full border border-gray-300 shadow-sm" 
                        style={{ backgroundColor: theme.background }}
                        title="Background"
                      ></div>
                      <div 
                        className="w-4 h-4 rounded-full border border-gray-300 shadow-sm" 
                        style={{ backgroundColor: theme.accent }}
                        title="Accent"
                      ></div>
                      <div 
                        className="w-4 h-4 rounded-full border border-gray-300 shadow-sm" 
                        style={{ backgroundColor: theme.text }}
                        title="Text"
                      ></div>
                    </div>
                    
                    {/* Tema adı */}
                    <span className={`text-sm font-medium capitalize ${
                      selectedTheme === key ? 'text-blue-600' : 'text-gray-700'
                    }`}>
                      {key}
                    </span>
                    
                    {/* Seçili durumu göstergesi */}
                    {selectedTheme === key && (
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-md">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    
                    {/* Hover efekti */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                📐 Boyut ve Platform Seçin
              </label>
              <div className="grid grid-cols-1 gap-3">
                {Object.entries(sizes).map(([key, size]) => {
                  const getPlatformInfo = (platformKey: string) => {
                    switch (platformKey) {
                      case 'twitter':
                        return {
                          name: 'Twitter',
                          icon: '🐦',
                          color: 'bg-blue-50 border-blue-200',
                          textColor: 'text-blue-700',
                          description: 'Sosyal medya paylaşımı için ideal'
                        };
                      case 'linkedin':
                        return {
                          name: 'LinkedIn',
                          icon: '💼',
                          color: 'bg-blue-50 border-blue-200',
                          textColor: 'text-blue-700',
                          description: 'Profesyonel paylaşım için optimize'
                        };
                      case 'standard':
                        return {
                          name: 'Standart',
                          icon: '📄',
                          color: 'bg-gray-50 border-gray-200',
                          textColor: 'text-gray-700',
                          description: 'Genel kullanım için uygun'
                        };
                      case 'square':
                        return {
                          name: 'Kare',
                          icon: '⬜',
                          color: 'bg-purple-50 border-purple-200',
                          textColor: 'text-purple-700',
                          description: 'Instagram story formatı'
                        };
                      case 'wide':
                        return {
                          name: 'Geniş',
                          icon: '📺',
                          color: 'bg-green-50 border-green-200',
                          textColor: 'text-green-700',
                          description: 'Blog ve makale için ideal'
                        };
                      default:
                        return {
                          name: size.label.split(' ')[0],
                          icon: '📐',
                          color: 'bg-gray-50 border-gray-200',
                          textColor: 'text-gray-700',
                          description: 'Özel format'
                        };
                    }
                  };

                  const platformInfo = getPlatformInfo(key);

                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedSize(key)}
                      className={`group w-full p-4 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg text-left ${
                        selectedSize === key
                          ? `${platformInfo.color} ring-2 ring-blue-200 shadow-md`
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {/* Platform ikonu */}
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${
                            selectedSize === key ? platformInfo.color : 'bg-gray-100'
                          }`}>
                            {platformInfo.icon}
                          </div>
                          
                          {/* Platform bilgileri */}
                          <div>
                            <span className={`text-sm font-semibold ${
                              selectedSize === key ? platformInfo.textColor : 'text-gray-700'
                            }`}>
                              {platformInfo.name}
                            </span>
                            <div className="text-xs text-gray-500 mt-0.5">
                              {platformInfo.description}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              {size.width} × {size.height} px • Max {size.maxLines} satır
                            </div>
                          </div>
                        </div>
                        
                        {/* Seçili durumu göstergesi */}
                        <div className={`flex items-center space-x-2 ${
                          selectedSize === key ? platformInfo.textColor : 'text-gray-400'
                        }`}>
                          {/* Aspect ratio göstergesi */}
                          <div className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">
                            {Math.round(size.width/size.height * 10)/10}:1
                          </div>
                          
                          {selectedSize === key && (
                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              
              {/* Kullanım ipuçları */}
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start space-x-2">
                  <span className="text-blue-500 text-sm">💡</span>
                  <div className="text-xs text-blue-700">
                    <strong>İpucu:</strong> Twitter ve LinkedIn için optimize edilmiş boyutlar sosyal medyada daha iyi görünür. 
                    Kare format Instagram story'ler için idealdir.
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Panel - Preview */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-medium text-gray-700 mb-4">
              Önizleme
            </h3>
            {code.trim() ? (
              <CodeCanvas
                code={beautifyCode(code)}
                language={finalLanguage}
                theme={currentTheme}
                width={currentSize.width}
                height={currentSize.height}
                maxLines={currentSize.maxLines}
              />
            ) : (
              <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Kod parçacığınızı yapıştırın</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
