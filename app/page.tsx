// filepath: app/page.tsx

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getAllPatterns } from '@/lib/patterns';
import {
  Crown,
  Layers,
  Wrench,
  Box,
  Copy,
  Database,
  Zap,
  GitBranch,
  TreePine,
  Sparkles,
  Building2,
  Feather,
  Shield,
  Link2,
  Terminal,
  Globe,
  Radio,
  Clock,
  Eye,
  Target,
  FileText,
  UserCheck,
} from 'lucide-react';

// ─── same variables ─────────────────────────────────────────────────────────

const typeLabels = {
  creational: 'Creational',
  structural: 'Structural',
  behavioral: 'Behavioral',
};

const typeColors = {
  creational: 'border-blue-700 bg-blue-900/20 text-blue-400',
  structural: 'border-purple-700 bg-purple-900/20 text-purple-400',
  behavioral: 'border-teal-700 bg-teal-900/20 text-teal-400',
};

const difficultyLabels: Record<number, string> = {
  1: 'Easy',
  2: 'Medium',
  3: 'Hard',
};

// ─── new styling maps ────────────────────────────────────────────────────────

type PatternType = 'creational' | 'structural' | 'behavioral';

const typeIconBg: Record<PatternType, string> = {
  creational: 'bg-blue-900/30',
  structural: 'bg-purple-900/30',
  behavioral: 'bg-teal-900/30',
};

const typeIconColor: Record<PatternType, string> = {
  creational: 'text-blue-400',
  structural: 'text-purple-400',
  behavioral: 'text-teal-400',
};

const typeDotColor: Record<PatternType, string> = {
  creational: 'bg-blue-500',
  structural: 'bg-purple-500',
  behavioral: 'bg-teal-500',
};

// ─── lucide icon map (keyed by pattern id) ───────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const patternIcons: Record<string, React.ComponentType<any>> = {
  'singleton': Crown,
  'builder': Layers,
  'factory-method': Wrench,
  'abstract-factory': Box,
  'prototype': Copy,
  'object-pool': Database,
  'adapter': Zap,
  'bridge': GitBranch,
  'composite': TreePine,
  'decorator': Sparkles,
  'facade': Building2,
  'flyweight': Feather,
  'proxy': Shield,
  'chain-of-responsibility': Link2,
  'command': Terminal,
  'interpreter': Globe,
  'mediator': Radio,
  'memento': Clock,
  'observer': Eye,
  'strategy': Target,
  'template-method': FileText,
  'visitor': UserCheck,
};

// ─── circuit-board SVG background ────────────────────────────────────────────

const circuitPatternSvg = `
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="none">
    <path d="M0 100 H72 V28 H132 V0"        stroke="%2300d9b8" stroke-width="1" stroke-opacity="0.13"/>
    <path d="M200 100 H128 V172 H68 V200"   stroke="%2300d9b8" stroke-width="1" stroke-opacity="0.13"/>
    <path d="M100 0 V72 H172 V132 H200"     stroke="%2300d9b8" stroke-width="1" stroke-opacity="0.13"/>
    <path d="M100 200 V128 H28 V68 H0"      stroke="%2300d9b8" stroke-width="1" stroke-opacity="0.13"/>
    <circle cx="72"  cy="100" r="3" fill="%2300d9b8" fill-opacity="0.22"/>
    <circle cx="128" cy="100" r="3" fill="%2300d9b8" fill-opacity="0.22"/>
    <circle cx="100" cy="72"  r="3" fill="%2300d9b8" fill-opacity="0.22"/>
    <circle cx="100" cy="128" r="3" fill="%2300d9b8" fill-opacity="0.22"/>
    <circle cx="132" cy="28"  r="4" fill="none" stroke="%2300d9b8" stroke-opacity="0.22" stroke-width="1.5"/>
    <circle cx="68"  cy="172" r="4" fill="none" stroke="%2300d9b8" stroke-opacity="0.22" stroke-width="1.5"/>
    <circle cx="172" cy="132" r="4" fill="none" stroke="%2300d9b8" stroke-opacity="0.22" stroke-width="1.5"/>
    <circle cx="28"  cy="68"  r="4" fill="none" stroke="%2300d9b8" stroke-opacity="0.22" stroke-width="1.5"/>
  </g>
</svg>`.trim().replace(/\n\s*/g, '');

const circuitBgStyle = {
  backgroundImage: `url("data:image/svg+xml,${circuitPatternSvg}")`,
  backgroundSize: '200px 200px',
} as const;

// ─── page ────────────────────────────────────────────────────────────────────

export default function Home() {
  const patterns = getAllPatterns();

  // Group patterns by type
  const creationalPatterns = patterns.filter((p) => p.metadata.type === 'creational');
  const structuralPatterns = patterns.filter((p) => p.metadata.type === 'structural');
  const behavioralPatterns = patterns.filter((p) => p.metadata.type === 'behavioral');

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0d1a' }}>

      {/* ── Hero Header ───────────────────────────────────────────── */}
      <header
        className="relative overflow-hidden py-20"
        style={{
          background: 'linear-gradient(180deg, #0c1024 0%, #0a0d1a 100%)',
          ...circuitBgStyle,
        }}
      >
        {/* corner bracket decorations */}
        <span className="absolute top-5 left-5  w-9 h-9 border-l-2 border-t-2 border-teal-500/25 pointer-events-none" />
        <span className="absolute top-5 right-5 w-9 h-9 border-r-2 border-t-2 border-teal-500/25 pointer-events-none" />
        <span className="absolute bottom-5 left-5  w-9 h-9 border-l-2 border-b-2 border-teal-500/25 pointer-events-none" />
        <span className="absolute bottom-5 right-5 w-9 h-9 border-r-2 border-b-2 border-teal-500/25 pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
            Master Design Patterns
          </h1>
          <p className="text-[#8892a4] text-base sm:text-lg">
            Interactive visualization of the 23 Gang-of-Four design patterns for effective learning.
          </p>
        </div>
      </header>

      {/* ── Main Content ──────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {patterns.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[#8892a4] text-lg">
              No patterns available yet. Check back soon!
            </p>
          </div>
        ) : (
          /* Vertical layout with sections and single-column cards */
          <div className="space-y-12">

            {/* ── Creational Patterns Section ───────────────── */}
            <section>
              <h2 className="text-lg font-semibold text-[#e2e8f0] mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                Creational Patterns
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {creationalPatterns.map((pattern) => {
                  const Icon = patternIcons[pattern.metadata.id] ?? Box;
                  return (
                    <Link
                      key={pattern.metadata.id}
                      href={`/patterns/${pattern.metadata.type}/${pattern.metadata.id}`}
                    >
                      <Card className="bg-[#111420] border-[#1d2035] hover:border-[#00d9b8]/60 transition-all duration-200 cursor-pointer group h-full">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3 mb-2">
                            <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-blue-900/30 mt-0.5">
                              <Icon className="w-4 h-4 text-blue-400" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-[#e2e8f0] group-hover:text-[#00d9b8] transition-colors">
                                {pattern.metadata.name}
                              </h3>
                            </div>
                          </div>
                          <p className="text-[#667190] text-xs leading-relaxed mb-3 line-clamp-2">
                            {pattern.metadata.intent || 'A design pattern for creating objects in a flexible manner.'}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge className="border-blue-700 bg-blue-900/20 text-blue-400 border text-[9px] px-1.5 py-0 h-4">
                              CREATIONAL
                            </Badge>
                            <Badge
                              variant="outline"
                              className={`text-[9px] px-1.5 py-0 h-4 ${pattern.metadata.difficulty === 1
                                  ? 'border-green-700 text-green-400'
                                  : pattern.metadata.difficulty === 2
                                    ? 'border-amber-700 text-amber-400'
                                    : 'border-red-700 text-red-400'
                                }`}
                            >
                              {pattern.metadata.difficulty === 1 ? 'EASY' : pattern.metadata.difficulty === 2 ? 'MEDIUM' : 'HARD'}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* ── Structural Patterns Section ───────────────── */}
            <section>
              <h2 className="text-lg font-semibold text-[#e2e8f0] mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                Structural Patterns
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {structuralPatterns.map((pattern) => {
                  const Icon = patternIcons[pattern.metadata.id] ?? Box;
                  return (
                    <Link
                      key={pattern.metadata.id}
                      href={`/patterns/${pattern.metadata.type}/${pattern.metadata.id}`}
                    >
                      <Card className="bg-[#111420] border-[#1d2035] hover:border-[#00d9b8]/60 transition-all duration-200 cursor-pointer group h-full">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3 mb-2">
                            <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-purple-900/30 mt-0.5">
                              <Icon className="w-4 h-4 text-purple-400" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-[#e2e8f0] group-hover:text-[#00d9b8] transition-colors">
                                {pattern.metadata.name}
                              </h3>
                            </div>
                          </div>
                          <p className="text-[#667190] text-xs leading-relaxed mb-3 line-clamp-2">
                            {pattern.metadata.intent || 'A design pattern for organizing classes and objects.'}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge className="border-purple-700 bg-purple-900/20 text-purple-400 border text-[9px] px-1.5 py-0 h-4">
                              STRUCTURAL
                            </Badge>
                            <Badge
                              variant="outline"
                              className={`text-[9px] px-1.5 py-0 h-4 ${pattern.metadata.difficulty === 1
                                  ? 'border-green-700 text-green-400'
                                  : pattern.metadata.difficulty === 2
                                    ? 'border-amber-700 text-amber-400'
                                    : 'border-red-700 text-red-400'
                                }`}
                            >
                              {pattern.metadata.difficulty === 1 ? 'EASY' : pattern.metadata.difficulty === 2 ? 'MEDIUM' : 'HARD'}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* ── Behavioral Patterns Section ───────────────── */}
            <section>
              <h2 className="text-lg font-semibold text-[#e2e8f0] mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                Behavioral Patterns
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {behavioralPatterns.map((pattern) => {
                  const Icon = patternIcons[pattern.metadata.id] ?? Box;
                  return (
                    <Link
                      key={pattern.metadata.id}
                      href={`/patterns/${pattern.metadata.type}/${pattern.metadata.id}`}
                    >
                      <Card className="bg-[#111420] border-[#1d2035] hover:border-[#00d9b8]/60 transition-all duration-200 cursor-pointer group h-full">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3 mb-2">
                            <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-teal-900/30 mt-0.5">
                              <Icon className="w-4 h-4 text-teal-400" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-[#e2e8f0] group-hover:text-[#00d9b8] transition-colors">
                                {pattern.metadata.name}
                              </h3>
                            </div>
                          </div>
                          <p className="text-[#667190] text-xs leading-relaxed mb-3 line-clamp-2">
                            {pattern.metadata.intent || 'A design pattern for communication between objects.'}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge className="border-teal-700 bg-teal-900/20 text-teal-400 border text-[9px] px-1.5 py-0 h-4">
                              BEHAVIORAL
                            </Badge>
                            <Badge
                              variant="outline"
                              className={`text-[9px] px-1.5 py-0 h-4 ${pattern.metadata.difficulty === 1
                                  ? 'border-green-700 text-green-400'
                                  : pattern.metadata.difficulty === 2
                                    ? 'border-amber-700 text-amber-400'
                                    : 'border-red-700 text-red-400'
                                }`}
                            >
                              {pattern.metadata.difficulty === 1 ? 'EASY' : pattern.metadata.difficulty === 2 ? 'MEDIUM' : 'HARD'}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>

          </div>
        )}
      </main>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer className="border-t border-[#181b2c] mt-16">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-[#404660]">
          <p>
            Design Patterns Visualizer — Built by{' '}
            <a
              href="https://www.linkedin.com/in/sithum-fernando/"
              className="text-[#00d9b8] hover:underline"
            >
              Sithum Dulain Fernando
            </a>{' '}
            &copy; 2026
          </p>
        </div>
      </footer>

    </div>
  );
}