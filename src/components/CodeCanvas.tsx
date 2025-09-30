'use client';

import { useEffect, useRef, useState } from 'react';
import { Stage, Layer, Text, Rect, Group } from 'react-konva';
import Konva from 'konva';
import { detectLanguage } from '@/lib/languageDetection';
import { highlightCode, HighlightedToken } from '@/lib/syntaxHighlighting';

interface CodeCanvasProps {
  code: string;
  theme: {
    background: string;
    text: string;
    accent: string;
  };
  width?: number;
  height?: number;
}

export default function CodeCanvas({ code, theme, width = 800, height = 600 }: CodeCanvasProps) {
  const stageRef = useRef<Konva.Stage>(null);
  const [highlightedTokens, setHighlightedTokens] = useState<HighlightedToken[]>([]);
  const [detectedLanguage, setDetectedLanguage] = useState<string>('');

  useEffect(() => {
    if (code) {
      const language = detectLanguage(code);
      if (language) {
        setDetectedLanguage(language.name);
        const tokens = highlightCode(code, language);
        setHighlightedTokens(tokens);
      } else {
        setDetectedLanguage('');
        setHighlightedTokens([{ text: code, type: 'normal', color: theme.text }]);
      }
    }
  }, [code, theme.text]);

  const downloadPNG = () => {
    if (stageRef.current) {
      const dataURL = stageRef.current.toDataURL({
        mimeType: 'image/png',
        quality: 1,
      });
      
      const link = document.createElement('a');
      link.download = 'snippet.png';
      link.href = dataURL;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <Stage
          ref={stageRef}
          width={width}
          height={height}
          style={{ backgroundColor: theme.background }}
        >
          <Layer>
            {/* Background */}
            <Rect
              x={0}
              y={0}
              width={width}
              height={height}
              fill={theme.background}
            />
            
            {/* Language Badge */}
            {detectedLanguage && (
              <Rect
                x={width - 120}
                y={10}
                width={100}
                height={25}
                fill="rgba(255, 255, 255, 0.1)"
                cornerRadius={12}
              />
            )}
            {detectedLanguage && (
              <Text
                x={width - 110}
                y={18}
                text={detectedLanguage}
                fontSize={12}
                fontFamily="'Fira Code', 'Monaco', 'Consolas', monospace"
                fill={theme.accent}
                align="center"
              />
            )}

            {/* Highlighted Code */}
            {highlightedTokens.map((token, index) => {
              const lines = token.text.split('\n');
              return lines.map((line, lineIndex) => {
                const yPosition = 20 + (index + lineIndex) * 20;
                return (
                  <Text
                    key={`${index}-${lineIndex}`}
                    x={20}
                    y={yPosition}
                    text={line}
                    fontSize={14}
                    fontFamily="'Fira Code', 'Monaco', 'Consolas', monospace"
                    fill={token.type === 'normal' ? theme.text : token.color}
                    width={width - 40}
                    align="left"
                  />
                );
              });
            })}
            
            {/* Accent line */}
            <Rect
              x={0}
              y={0}
              width={4}
              height={height}
              fill={theme.accent}
            />
          </Layer>
        </Stage>
      </div>
      
      <button
        onClick={downloadPNG}
        disabled={!code.trim()}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        PNG İndir
      </button>
    </div>
  );
}
