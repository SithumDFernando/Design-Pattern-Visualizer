// filepath: components/CodeSandbox.tsx

'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { codeToHtml } from 'shiki';
import type { CodeExamples } from '@/lib/patterns/types';

interface CodeSandboxProps {
  codeExamples: CodeExamples;
  highlightLines?: { startLine: number; endLine: number };
  activeLanguage?: string;
}

type Language = 'typescript' | 'python' | 'java' | 'go';

const languageLabels: Record<Language, string> = {
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  go: 'Go',
};

export function CodeSandbox({ codeExamples, highlightLines, activeLanguage }: CodeSandboxProps) {
  const [highlightedCode, setHighlightedCode] = useState<Record<Language, string>>({
    typescript: '',
    python: '',
    java: '',
    go: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLang, setSelectedLang] = useState<Language | null>(null);
  const codeContainerRef = useRef<HTMLDivElement>(null);

  const availableLanguages = useMemo(() => Object.keys(codeExamples) as Language[], [codeExamples]);

  // Auto-switch language when activeLanguage changes
  useEffect(() => {
    if (activeLanguage && availableLanguages.includes(activeLanguage as Language)) {
      setSelectedLang(activeLanguage as Language);
    }
  }, [activeLanguage, availableLanguages]);

  const currentLang = selectedLang || availableLanguages[0];

  useEffect(() => {
    async function highlightCode() {
      setIsLoading(true);
      const highlighted: Record<Language, string> = {
        typescript: '',
        python: '',
        java: '',
        go: '',
      };

      for (const lang of availableLanguages) {
        const code = codeExamples[lang];
        if (code) {
          try {
            const html = await codeToHtml(code, {
              lang: lang === 'typescript' ? 'typescript' : lang,
              theme: 'github-dark',
            });
            highlighted[lang] = html;
          } catch (error) {
            console.error(`Failed to highlight ${lang}:`, error);
            highlighted[lang] = `<pre><code>${escapeHtml(code)}</code></pre>`;
          }
        }
      }

      setHighlightedCode(highlighted);
      setIsLoading(false);
    }

    if (codeExamples) {
      highlightCode();
    }
  }, [codeExamples, availableLanguages]);

  // Calculate highlight overlay position
  const lineHeight = 20.8; // Approximate line height in pixels for 13px font with 1.6 line-height
  const codePaddingTop = 16; // p-4 = 16px

  if (availableLanguages.length === 0) {
    return (
      <div className="p-4 text-center text-[#8892a4]">
        No code examples available
      </div>
    );
  }

  return (
    <div className="cyber-panel overflow-hidden h-full flex flex-col">
      {/* Language tabs */}
      <div className="border-b border-[#2a2d3e] bg-[#161b22] px-3 flex-shrink-0">
        <div className="flex gap-1 h-10 items-center">
          {availableLanguages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLang(lang)}
              className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                currentLang === lang
                  ? 'text-[#00d9b8] bg-[#00d9b8]/10 font-medium'
                  : 'text-[#8892a4] hover:text-[#e2e8f0]'
              }`}
            >
              {languageLabels[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Code content */}
      <div className="flex-1 overflow-auto relative" ref={codeContainerRef}>
        {isLoading ? (
          <div className="flex items-center justify-center h-48 text-[#8892a4]">
            Loading code...
          </div>
        ) : (
          <div className="relative">
            {/* Highlight overlay */}
            {highlightLines && (
              <div
                className="code-highlight-overlay"
                style={{
                  top: `${codePaddingTop + (highlightLines.startLine - 1) * lineHeight}px`,
                  height: `${(highlightLines.endLine - highlightLines.startLine + 1) * lineHeight}px`,
                }}
              />
            )}
            <div
              className="shiki-code p-4 text-sm"
              dangerouslySetInnerHTML={{
                __html: highlightedCode[currentLang] || '',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}