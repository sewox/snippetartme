'use client';

import { useState } from 'react';
import CodeCanvas from '@/components/CodeCanvas';

export default function Home() {
  const [code, setCode] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('dark');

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
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                Kod Parçacığınızı Yapıştırın
              </label>
              <textarea
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Kod parçacığınızı buraya yapıştırın..."
                className="w-full h-64 p-4 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Theme Selector */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Tema Seçin
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(themes).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTheme(key)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedTheme === key
                        ? 'border-blue-500 ring-2 ring-blue-200'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div
                      className="w-full h-8 rounded mb-2"
                      style={{ backgroundColor: theme.background }}
                    />
                    <span className="text-xs font-medium text-gray-700 capitalize">
                      {key}
                    </span>
                  </button>
                ))}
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
                code={code}
                theme={currentTheme}
                width={600}
                height={400}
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
