// filepath: components/CodeSandbox.tsx

'use client';

import { useState, useEffect, useMemo } from 'react';
import { codeToHtml } from 'shiki';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CodeExamples } from '@/lib/patterns/types';

interface CodeSandboxProps {
  codeExamples: CodeExamples;
}

type Language = 'typescript' | 'python' | 'java' | 'go';

const languageLabels: Record<Language, string> = {
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  go: 'Go',
};

const languageExtensions: Record<Language, string> = {
  typescript: 'ts',
  python: 'py',
  java: 'java',
  go: 'go',
};

export function CodeSandbox({ codeExamples }: CodeSandboxProps) {
  const [highlightedCode, setHighlightedCode] = useState<Record<Language, string>>({
    typescript: '',
    python: '',
    java: '',
    go: '',
  });
  const [isLoading, setIsLoading] = useState(true);

  const availableLanguages = useMemo(() => Object.keys(codeExamples) as Language[], [codeExamples]);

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
            // Fallback to plain text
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

  if (availableLanguages.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        No code examples available
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#2a2d3e] bg-[#0d1117] overflow-hidden">
      <Tabs defaultValue={availableLanguages[0]} className="w-full">
        <div className="border-b border-[#2a2d3e] bg-[#161b22] px-2">
          <TabsList className="h-10 bg-transparent">
            {availableLanguages.map((lang) => (
              <TabsTrigger
                key={lang}
                value={lang}
                className="data-[state=active]:bg-transparent data-[state=active]:text-[#00d9b8] data-[state=active]:border-b-2 data-[state=active]:border-[#00d9b8] text-[#8892a4] hover:text-[#e2e8f0]"
              >
                {languageLabels[lang]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {availableLanguages.map((lang) => (
          <TabsContent key={lang} value={lang} className="mt-0">
            <div className="relative">
              {isLoading ? (
                <div className="flex items-center justify-center h-48 text-[#8892a4]">
                  Loading code...
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <div
                    className="shiki-code p-4 text-sm"
                    dangerouslySetInnerHTML={{
                      __html: highlightedCode[lang] || '',
                    }}
                  />
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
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