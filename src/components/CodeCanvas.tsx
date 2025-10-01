'use client';

import { useEffect, useRef, useState } from 'react';
import { detectLanguage, LanguageInfo } from '@/lib/languageDetection';
import { highlightCode, HighlightedToken } from '@/lib/syntaxHighlighting';

interface CodeCanvasProps {
  code: string;
  language?: LanguageInfo | null;
  theme: {
    background: string;
    text: string;
    accent: string;
  };
  width?: number;
  height?: number;
  maxLines?: number;
}

export default function CodeCanvas({ code, language, theme, width = 800, height = 600, maxLines = 20 }: CodeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [highlightedTokens, setHighlightedTokens] = useState<HighlightedToken[]>([]);
  const [detectedLanguage, setDetectedLanguage] = useState<string>('');

  useEffect(() => {
    if (code) {
      // Use provided language or fallback to auto-detection
      const finalLanguage = language || detectLanguage(code);
      
      if (finalLanguage) {
        setDetectedLanguage(finalLanguage.name);
        const tokens = highlightCode(code, finalLanguage);
        setHighlightedTokens(tokens);
      } else {
        setDetectedLanguage('');
        setHighlightedTokens([{ text: code, type: 'normal', color: theme.text }]);
      }
    }
  }, [code, language, theme.text]);

  useEffect(() => {
    if (canvasRef.current && highlightedTokens.length > 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear canvas
      ctx.fillStyle = theme.background;
      ctx.fillRect(0, 0, width, height);

      // Draw accent line
      ctx.fillStyle = theme.accent;
      ctx.fillRect(0, 0, 4, height);

      // Draw language badge
      if (detectedLanguage) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        // Draw rounded rectangle manually
        const x = width - 120;
        const y = 10;
        const w = 100;
        const h = 25;
        const r = 12;
        
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
        
        ctx.fillStyle = theme.accent;
        ctx.font = '12px "Fira Code", "Monaco", "Consolas", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(detectedLanguage, width - 70, 27);
      }

      // Calculate dynamic font size based on code length
      const totalLines = code.split('\n').length;
      const availableHeight = height - 80; // Reserve space for badge and padding
      
      // Base font size calculation - much larger minimum
      const baseFontSize = Math.max(16, Math.min(24, availableHeight / Math.min(totalLines, maxLines) * 1.2));
      const fontSize = Math.round(baseFontSize);
      const lineHeight = fontSize * 1.4; // Line height is 140% of font size
      
      // Draw code with proper syntax highlighting
      ctx.font = `${fontSize}px "Fira Code", "Monaco", "Consolas", monospace`;
      ctx.textAlign = 'left';
      let yPosition = 40; // Start a bit lower for language badge
      let lineCount = 0;
      
      // Process tokens line by line with syntax highlighting
      let currentLine = '';
      let currentLineTokens: HighlightedToken[] = [];
      
      const processLine = () => {
        if (lineCount >= maxLines) return;
        
        let xPosition = 20;
        currentLineTokens.forEach(token => {
          if (lineCount < maxLines) {
            // Enhanced color handling for better editor-like appearance
            let color = theme.text;
            
            switch (token.type) {
              case 'keyword':
                color = '#569cd6'; // Blue for keywords
                break;
              case 'string':
                color = '#ce9178'; // Orange for strings
                break;
              case 'comment':
                color = '#6a9955'; // Green for comments
                break;
              case 'number':
                color = '#b5cea8'; // Light green for numbers
                break;
              case 'function':
                color = '#dcdcaa'; // Yellow for functions
                break;
              case 'identifier':
                color = '#9cdcfe'; // Light blue for identifiers
                break;
              case 'operator':
                color = '#d4d4d4'; // Light gray for operators
                break;
              case 'whitespace':
                color = theme.text; // Theme color for whitespace
                break;
              default:
                color = token.color || theme.text;
            }
            
            ctx.fillStyle = color;
            ctx.fillText(token.text, xPosition, yPosition);
            xPosition += ctx.measureText(token.text).width;
          }
        });
        
        if (lineCount < maxLines) {
          yPosition += lineHeight;
          lineCount++;
        }
        currentLineTokens = [];
      };
      
      highlightedTokens.forEach(token => {
        const lines = token.text.split('\n');
        lines.forEach((line, index) => {
          if (index > 0) {
            processLine(); // Process previous line
          }
          if (line || currentLineTokens.length === 0) {
            currentLineTokens.push({ ...token, text: line });
          }
        });
      });
      
      if (currentLineTokens.length > 0) {
        processLine();
      }
      
          // Show truncation message if needed
          if (totalLines > maxLines) {
            ctx.fillStyle = theme.accent;
            ctx.font = `${Math.max(12, fontSize - 2)}px "Fira Code", "Monaco", "Consolas", monospace`;
            ctx.fillText(`... (${totalLines - maxLines} more lines)`, 20, yPosition + lineHeight);
          }
    }
  }, [highlightedTokens, detectedLanguage, theme, width, height]);

  const downloadPNG = () => {
    if (canvasRef.current) {
      const dataURL = canvasRef.current.toDataURL('image/png');
      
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
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          style={{ 
            backgroundColor: theme.background,
            width: '100%',
            height: 'auto',
            maxWidth: '600px'
          }}
        />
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
