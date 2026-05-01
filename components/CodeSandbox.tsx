// filepath: components/CodeSandbox.tsx

'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { codeToHtml } from 'shiki';
import type { CodeExamples, CodeHighlight } from '@/lib/patterns/types';

interface CodeSandboxProps {
  codeExamples: CodeExamples;
  codeHighlight?: CodeHighlight;
}

type Language = 'typescript' | 'python' | 'java' | 'cpp' | 'go';

const languageLabels: Record<Language, string> = {
  java: 'Java',
  cpp: 'C++',
  python: 'Python',
  typescript: 'TypeScript',
  go: 'Go',
};

// Shiki language identifiers
const shikiLangs: Record<Language, string> = {
  java: 'java',
  cpp: 'cpp',
  python: 'python',
  typescript: 'typescript',
  go: 'go',
};

export function CodeSandbox({ codeExamples, codeHighlight }: CodeSandboxProps) {
  const [highlightedCode, setHighlightedCode] = useState<Record<Language, string>>({
    typescript: '',
    python: '',
    java: '',
    cpp: '',
    go: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLang, setSelectedLang] = useState<Language>('java');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const codeContainerRef = useRef<HTMLDivElement>(null);

  const availableLanguages = useMemo(() => {
    const langs = Object.keys(codeExamples) as Language[];
    // Sort to ensure a consistent order
    return langs.sort((a, b) => {
      const order = ['java', 'cpp', 'python', 'typescript', 'go'];
      return order.indexOf(a) - order.indexOf(b);
    });
  }, [codeExamples]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const savedLang = localStorage.getItem('design-pattern-lang') as Language;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (savedLang && availableLanguages.includes(savedLang)) {
      setTimeout(() => setSelectedLang(savedLang), 0);
    } else if (availableLanguages.includes('java')) {
      setTimeout(() => setSelectedLang('java'), 0);
    } else if (availableLanguages.length > 0) {
      setTimeout(() => setSelectedLang(availableLanguages[0]), 0);
    }
  }, [availableLanguages]);

  const handleLanguageChange = (lang: Language) => {
    setSelectedLang(lang);
    localStorage.setItem('design-pattern-lang', lang);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    async function highlightCode() {
      setIsLoading(true);
      const highlighted = { ...highlightedCode };

      for (const lang of availableLanguages) {
        const code = codeExamples[lang];
        if (code) {
          try {
            const html = await codeToHtml(code, {
              lang: shikiLangs[lang],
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

    if (codeExamples && availableLanguages.length > 0) {
      highlightCode();
    }
  }, [codeExamples, availableLanguages]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isDropdownOpen && !(e.target as Element).closest('.lang-dropdown-container')) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  // Dynamic measurement for highlight overlay
  const [highlightStyle, setHighlightStyle] = useState<{ top: number; height: number } | null>(null);
  const activeHighlight = codeHighlight?.[selectedLang];
  
  useEffect(() => {
    if (!activeHighlight || !codeContainerRef.current || isLoading) {
      setHighlightStyle(null);
      return;
    }

    // Small delay to ensure React has flushed the HTML into the DOM
    const timer = setTimeout(() => {
      if (!codeContainerRef.current) return;
      
      const relativeContainer = codeContainerRef.current.querySelector('.code-relative-wrapper');
      const lines = codeContainerRef.current.querySelectorAll('.line');
      
      if (!relativeContainer || lines.length === 0) return;

      const startIdx = Math.max(0, activeHighlight.startLine - 1);
      const endIdx = Math.min(lines.length - 1, activeHighlight.endLine - 1);

      const startLineEl = lines[startIdx] as HTMLElement;
      const endLineEl = lines[endIdx] as HTMLElement;

      if (startLineEl && endLineEl) {
        const containerRect = relativeContainer.getBoundingClientRect();
        const startRect = startLineEl.getBoundingClientRect();
        const endRect = endLineEl.getBoundingClientRect();

        const top = startRect.top - containerRect.top;
        const height = endRect.bottom - startRect.top;

        setHighlightStyle({ top, height });

        // Auto-scroll logic: scroll the container so the highlight is centered if out of view
        const container = codeContainerRef.current;
        const currentScrollTop = container.scrollTop;
        const containerHeight = container.clientHeight;
        
        // The highlight's position relative to the current visible viewport of the container
        const highlightViewportTop = top - currentScrollTop;
        const highlightViewportBottom = highlightViewportTop + height;

        // Check if out of view (allowing a 40px margin)
        const isOutOfView = highlightViewportTop < 40 || highlightViewportBottom > containerHeight - 40;

        if (isOutOfView) {
          container.scrollTo({
            top: Math.max(0, top - containerHeight / 2 + height / 2),
            behavior: 'smooth'
          });
        }
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [activeHighlight, selectedLang, isLoading, highlightedCode]);

  if (availableLanguages.length === 0) {
    return (
      <div className="p-4 text-center text-[#8892a4]">
        No code examples available
      </div>
    );
  }

  return (
    <div className="cyber-panel overflow-hidden h-full flex flex-col">
      {/* Panel Header with Custom Dropdown */}
      <div className="border-b border-[#2a2d3e] bg-[#161b22] px-4 py-2 flex-shrink-0 flex items-center justify-between">
        <div className="text-sm font-mono text-[#8892a4]">Implementation</div>
        
        <div className="relative lang-dropdown-container">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#2a2d3e] bg-[#1a1d27] text-sm text-[#e2e8f0] hover:border-[#00d9b8] transition-colors"
          >
            {languageLabels[selectedLang] || 'Select Language'}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}>
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-1 w-40 bg-[#1a1d27] border border-[#2a2d3e] rounded-md shadow-xl z-50 overflow-hidden">
              {availableLanguages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    selectedLang === lang
                      ? 'bg-[#00d9b8]/10 text-[#00d9b8]'
                      : 'text-[#8892a4] hover:bg-[#222536] hover:text-[#e2e8f0]'
                  }`}
                >
                  {languageLabels[lang]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Code content */}
      <div className="flex-1 overflow-auto relative" ref={codeContainerRef}>
        {isLoading ? (
          <div className="flex items-center justify-center h-48 text-[#8892a4]">
            Loading code...
          </div>
        ) : (
          <div className="relative code-relative-wrapper">
            {/* Highlight overlay */}
            {highlightStyle && (
              <div
                className="code-highlight-overlay"
                style={{
                  top: `${highlightStyle.top}px`,
                  height: `${highlightStyle.height}px`,
                }}
              />
            )}
            <div
              className="shiki-code p-4 text-sm"
              dangerouslySetInnerHTML={{
                __html: highlightedCode[selectedLang] || '',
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