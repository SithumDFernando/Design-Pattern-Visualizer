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

// ─── enhanced gradient maps ──────────────────────────────────────────────────

const typeGlowColor: Record<PatternType, string> = {
    creational: 'rgba(59, 130, 246, 0.15)',
    structural: 'rgba(147, 51, 234, 0.15)',
    behavioral: 'rgba(20, 184, 166, 0.15)',
};

const typeBorderHover: Record<PatternType, string> = {
    creational: 'hover:border-blue-500/60',
    structural: 'hover:border-purple-500/60',
    behavioral: 'hover:border-teal-500/60',
};

// ─── lucide icon map (keyed by pattern id) ───────────────────────────────────
// No new packages needed — lucide-react is already installed.
// These are substitute icons; replace values here if you add custom SVG icons later.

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

// ─── animated gradient background ────────────────────────────────────────────

const animatedGradientStyle = {
    background: 'linear-gradient(135deg, #0a0d1a 0%, #1a1040 25%, #0a1a2a 50%, #1a0a2a 75%, #0a0d1a 100%)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
} as const;

// ─── circuit-board SVG background (data URI, no extra assets needed) ─────────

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

    return (
        <div className="min-h-screen" style={{ backgroundColor: '#0a0d1a' }}>
            {/* Add keyframe animation for gradient */}
            <style jsx global>{`
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes pulse-glow {
                    0%, 100% { box-shadow: 0 0 20px rgba(0, 217, 184, 0.1); }
                    50% { box-shadow: 0 0 40px rgba(0, 217, 184, 0.2); }
                }
            `}</style>

            {/* ── Hero Header ───────────────────────────────────────────── */}
            <header
                className="relative overflow-hidden py-32"
                style={{
                    ...animatedGradientStyle,
                    ...circuitBgStyle,
                }}
            >
                {/* Animated floating orbs */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
                        style={{ animationDuration: '8s' }} />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
                        style={{ animationDuration: '12s', animationDelay: '2s' }} />
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"
                        style={{ animationDuration: '10s', animationDelay: '4s' }} />
                </div>

                {/* corner bracket decorations */}
                <span className="absolute top-5 left-5  w-12 h-12 border-l-2 border-t-2 border-teal-500/40 pointer-events-none animate-pulse" />
                <span className="absolute top-5 right-5 w-12 h-12 border-r-2 border-t-2 border-teal-500/40 pointer-events-none animate-pulse"
                    style={{ animationDelay: '1s' }} />
                <span className="absolute bottom-5 left-5  w-12 h-12 border-l-2 border-b-2 border-teal-500/40 pointer-events-none animate-pulse"
                    style={{ animationDelay: '2s' }} />
                <span className="absolute bottom-5 right-5 w-12 h-12 border-r-2 border-b-2 border-teal-500/40 pointer-events-none animate-pulse"
                    style={{ animationDelay: '3s' }} />

                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-5">
                    <div className="h-full w-full"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(0, 217, 184, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 217, 184, 0.3) 1px, transparent 1px)',
                            backgroundSize: '60px 60px',
                        }}
                    />
                </div>

                <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
                    {/* Badge */}
                    <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                        <span className="text-teal-400 text-sm font-medium">Interactive Learning Platform</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                        Master{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-400 to-purple-400">
                            Design Patterns
                        </span>
                    </h1>
                    <p className="text-[#8892a4] text-xl max-w-2xl mx-auto mb-8">
                        Interactive visualization of the 23 Gang-of-Four design patterns for effective learning.
                    </p>

                    {/* Stats */}
                    <div className="flex justify-center gap-8 mt-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-teal-400">23</div>
                            <div className="text-sm text-[#667190]">Patterns</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-blue-400">3</div>
                            <div className="text-sm text-[#667190]">Categories</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-400">∞</div>
                            <div className="text-sm text-[#667190]">Possibilities</div>
                        </div>
                    </div>
                </div>

                {/* Bottom gradient fade */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0d1a] to-transparent" />
            </header>

            {/* ── Main Content ──────────────────────────────────────────── */}
            <main className="max-w-screen-2xl mx-auto px-6 py-16">
                {patterns.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#111420] border border-[#1d2035] mb-6">
                            <Sparkles className="w-10 h-10 text-[#404660]" />
                        </div>
                        <p className="text-[#8892a4] text-lg">
                            No patterns available yet. Check back soon!
                        </p>
                    </div>
                ) : (
                    /* outer 3-column layout — one column per pattern type */
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        {(['creational', 'structural', 'behavioral'] as const).map((type) => {
                            const typePatterns = patterns.filter((p) => p.metadata.type === type);
                            if (typePatterns.length === 0) return null;

                            return (
                                <section key={type} className="relative">
                                    {/* Section glow effect */}
                                    <div className="absolute inset-0 rounded-2xl opacity-20 blur-2xl"
                                        style={{ background: typeGlowColor[type] }} />

                                    {/* section header */}
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="text-xl font-semibold text-[#e2e8f0] flex items-center gap-2">
                                                <div className="relative">
                                                    <span className={`w-3 h-3 rounded-full ${typeDotColor[type]} inline-block`} />
                                                    <span className={`absolute inset-0 w-3 h-3 rounded-full ${typeDotColor[type]} animate-ping opacity-75`} />
                                                </div>
                                                {typeLabels[type]} Patterns
                                            </h2>
                                            <Badge className="bg-[#111420] text-[#667190] border-[#1d2035]">
                                                {typePatterns.length}
                                            </Badge>
                                        </div>

                                        {/* inner 2-col card grid */}
                                        <div className="grid grid-cols-2 gap-3">
                                            {typePatterns.map((pattern) => {
                                                const Icon = patternIcons[pattern.metadata.id] ?? Box;

                                                return (
                                                    <Link
                                                        key={pattern.metadata.id}
                                                        href={`/patterns/${pattern.metadata.type}/${pattern.metadata.id}`}
                                                        className="group block"
                                                    >
                                                        <Card className={`
                                                            bg-[#111420] border-[#1d2035] 
                                                            hover:scale-105 hover:shadow-2xl
                                                            transition-all duration-300 cursor-pointer 
                                                            group relative overflow-hidden
                                                            ${typeBorderHover[type]}
                                                        `}
                                                            style={{
                                                                animation: 'float 6s ease-in-out infinite',
                                                                animationDelay: `${Math.random() * 2}s`,
                                                            }}
                                                        >
                                                            {/* Hover glow effect */}
                                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                                style={{ background: `radial-gradient(circle at center, ${typeGlowColor[type]} 0%, transparent 70%)` }} />

                                                            <CardContent className="p-3 relative z-10">
                                                                <div className="flex flex-row items-center gap-3">
                                                                    {/* icon with hover rotation */}
                                                                    <div className={`
                                                                        flex-shrink-0 flex items-center justify-center 
                                                                        w-10 h-10 rounded-lg 
                                                                        ${typeIconBg[type]}
                                                                        group-hover:scale-110 group-hover:rotate-6
                                                                        transition-transform duration-300
                                                                    `}>
                                                                        <Icon className={`w-5 h-5 ${typeIconColor[type]}`} />
                                                                    </div>

                                                                    {/* name + badges */}
                                                                    <div className="flex flex-col gap-1.5 min-w-0">
                                                                        <h3 className="text-xs font-bold text-[#e2e8f0] leading-snug group-hover:text-[#00d9b8] transition-colors truncate">
                                                                            {pattern.metadata.name}
                                                                        </h3>
                                                                        <div className="flex flex-wrap gap-1">
                                                                            <Badge
                                                                                className={`${typeColors[pattern.metadata.type as PatternType]} border text-[9px] px-1.5 py-0 h-4 group-hover:scale-105 transition-transform`}
                                                                            >
                                                                                {typeLabels[pattern.metadata.type as PatternType]}
                                                                            </Badge>
                                                                            <Badge
                                                                                variant="outline"
                                                                                className={`text-[9px] px-1.5 py-0 h-4 group-hover:scale-105 transition-transform ${pattern.metadata.difficulty === 1
                                                                                        ? 'border-green-700 text-green-400'
                                                                                        : pattern.metadata.difficulty === 2
                                                                                            ? 'border-amber-700 text-amber-400'
                                                                                            : 'border-red-700 text-red-400'
                                                                                    }`}
                                                                            >
                                                                                {difficultyLabels[pattern.metadata.difficulty]}
                                                                            </Badge>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </CardContent>
                                                        </Card>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </main>

            {/* ── Footer ────────────────────────────────────────────────── */}
            <footer className="border-t border-[#181b2c] mt-16 relative">
                {/* Footer glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />

                <div className="max-w-6xl mx-auto px-6 py-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-[#404660]">
                            <Box className="w-4 h-4 text-teal-500/50" />
                            <span>Design Patterns Visualizer</span>
                        </div>

                        <p className="text-[#404660] text-center">
                            Built with 💜 by{' '}
                            <a
                                href="https://www.linkedin.com/in/sithum-fernando/"
                                className="text-[#00d9b8] hover:text-teal-300 transition-colors relative group"
                            >
                                Sithum Dulain Fernando
                                <span className="absolute bottom-0 left-0 w-full h-px bg-[#00d9b8] transform scale-x-0 group-hover:scale-x-100 transition-transform" />
                            </a>{' '}
                            &copy; 2026
                        </p>

                        <div className="flex items-center gap-1 text-[#404660] text-sm">
                            <Sparkles className="w-3 h-3" />
                            <span>v1.0.0</span>
                        </div>
                    </div>
                </div>
            </footer>

        </div>
    );
}