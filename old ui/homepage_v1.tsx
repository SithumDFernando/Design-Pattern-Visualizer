// filepath: app/page.tsx

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getAllPatterns } from '@/lib/patterns';
import {
    Crown,
    Hammer,
    Factory,
    Boxes,
    Copy,
    Package,
    Plug,
    Network,
    GitMerge,
    Sparkles,
    Building2,
    Feather,
    Shield,
    Link as LinkIcon,
    Terminal,
    Languages,
    Workflow,
    History,
    Eye,
    Activity,
    Compass,
    FileCode,
    User,
} from 'lucide-react';

const icons: Record<string, any> = {
    singleton: Crown,
    builder: Hammer,
    factory: Factory,
    'abstract-factory': Boxes,
    prototype: Copy,
    'object-pool': Package,
    adapter: Plug,
    bridge: Network,
    composite: GitMerge,
    decorator: Sparkles,
    facade: Building2,
    flyweight: Feather,
    proxy: Shield,
    'chain-of-responsibility': LinkIcon,
    command: Terminal,
    interpreter: Languages,
    mediator: Workflow,
    memento: History,
    observer: Eye,
    state: Activity,
    strategy: Compass,
    'template-method': FileCode,
    visitor: User,
};

const difficultyLabels = {
    1: 'Easy',
    2: 'Medium',
    3: 'Hard',
};

const themeMap = {
    creational: {
        label: 'Creational',
        color: 'text-blue-400',
        dotColor: 'bg-blue-500 shadow-[0_0_10px_#3b82f6]',
        borderColor: 'hover:border-blue-500/50 hover:shadow-[0_0_15px_-3px_rgba(59,130,246,0.5)]',
        badgeColor: 'bg-blue-500/15 border-blue-500/40 text-blue-400',
        iconColor: 'text-blue-400 bg-blue-500/10'
    },
    structural: {
        label: 'Structural',
        color: 'text-purple-400',
        dotColor: 'bg-purple-500 shadow-[0_0_10px_#a855f7]',
        borderColor: 'hover:border-purple-500/50 hover:shadow-[0_0_15px_-3px_rgba(168,85,247,0.5)]',
        badgeColor: 'bg-purple-500/15 border-purple-500/40 text-purple-400',
        iconColor: 'text-purple-400 bg-purple-500/10'
    },
    behavioral: {
        label: 'Behavioral',
        color: 'text-teal-400',
        dotColor: 'bg-teal-500 shadow-[0_0_10px_#14b8a6]',
        borderColor: 'hover:border-teal-500/50 hover:shadow-[0_0_15px_-3px_rgba(20,184,166,0.5)]',
        badgeColor: 'bg-teal-500/15 border-teal-500/40 text-teal-400',
        iconColor: 'text-teal-400 bg-teal-500/10'
    }
};

export default function Home() {
    const patterns = getAllPatterns();

    return (
        <div className="min-h-screen bg-[#0d0e15] text-slate-100 font-sans relative overflow-x-hidden">
            {/* Background neon glow */}
            <div
                className="absolute inset-0 pointer-events-none select-none overflow-hidden mix-blend-screen opacity-20"
                style={{
                    backgroundImage: `radial-gradient(ellipse at top, rgba(59, 130, 246, 0.18), transparent)`,
                    backgroundPosition: 'center top',
                    backgroundSize: '100% 500px',
                    backgroundRepeat: 'no-repeat'
                }}
            />

            {/* Header */}
            <header className="relative pt-12 pb-10 px-6">
                <div className="max-w-7xl mx-auto flex flex-col items-center">
                    <h1
                        className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3 text-center select-none text-white"
                        style={{
                            textShadow: '0 0 40px rgba(147, 197, 253, 0.2)'
                        }}
                    >
                        Master Design Patterns
                    </h1>
                    <p className="text-slate-400 text-base sm:text-lg max-w-2xl text-center select-none">
                        Interactive visualization of the 23 Gang-of-Four design patterns for effective learning.
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative max-w-[1700px] mx-auto px-4 sm:px-6 pb-24">
                {patterns.length === 0 ? (
                    <div className="text-center py-20 bg-[#12141d]/50 border border-slate-800/40 rounded-2xl">
                        <p className="text-slate-500 text-lg">
                            No patterns available yet. Check back soon!
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        {(['creational', 'structural', 'behavioral'] as const).map((type) => {
                            const typePatterns = patterns.filter((p) => p.metadata.type === type);
                            if (typePatterns.length === 0) return null;

                            const theme = themeMap[type];

                            return (
                                <section key={type} className="flex flex-col gap-5">
                                    {/* Category Title */}
                                    <div className="flex items-center gap-3 border-b border-slate-800/50 pb-2.5 mb-1">
                                        <span className={`w-3 h-3 rounded-full flex-shrink-0 ${theme.dotColor}`} />
                                        <h2 className="text-lg sm:text-xl font-bold text-slate-100">
                                            {theme.label} Patterns
                                        </h2>
                                    </div>

                                    {/* Pattern Cards Grid inside Category */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 items-start">
                                        {typePatterns.map((pattern) => {
                                            const Icon = icons[pattern.metadata.id] || Boxes;
                                            const diffColor =
                                                pattern.metadata.difficulty === 1
                                                    ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400'
                                                    : pattern.metadata.difficulty === 2
                                                        ? 'border-amber-500/30 bg-amber-500/5 text-amber-400'
                                                        : 'border-rose-500/30 bg-rose-500/5 text-rose-400';

                                            return (
                                                <Link
                                                    key={pattern.metadata.id}
                                                    href={`/patterns/${pattern.metadata.type}/${pattern.metadata.id}`}
                                                    className="block group select-none"
                                                >
                                                    <Card
                                                        className={`bg-[#141620] border-[#222736] hover:bg-[#1a1c27] hover:border-slate-700 ${theme.borderColor} transition-all duration-300 cursor-pointer aspect-square relative overflow-hidden flex flex-col justify-between`}
                                                    >
                                                        <CardContent className="p-3.5 flex flex-col h-full justify-between">
                                                            <div className="flex flex-col gap-2">
                                                                {/* Icon */}
                                                                <div className={`p-2 rounded-xl w-fit ${theme.iconColor} border border-transparent group-hover:border-current/10 transition-transform duration-300 group-hover:scale-105`}>
                                                                    <Icon className="w-5 h-5" />
                                                                </div>

                                                                {/* Name */}
                                                                <h3 className="text-sm sm:text-base font-bold text-slate-200 group-hover:text-white transition-colors leading-tight tracking-tight">
                                                                    {pattern.metadata.name}
                                                                </h3>
                                                            </div>

                                                            {/* Badges / Footer */}
                                                            <div className="flex flex-wrap items-center gap-1 mt-auto">
                                                                <Badge className={`${theme.badgeColor} border text-[9px] px-1.5 py-0.5 font-medium rounded-full pointer-events-none select-none uppercase tracking-wider`}>
                                                                    {theme.label}
                                                                </Badge>
                                                                <Badge className={`${diffColor} border text-[9px] px-1.5 py-0.5 font-medium rounded-full pointer-events-none select-none uppercase tracking-wider`}>
                                                                    {difficultyLabels[pattern.metadata.difficulty]}
                                                                </Badge>
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800/40 bg-[#0d0e15] relative mt-16 select-none">
                <div className="max-w-7xl mx-auto px-6 py-6 text-center text-slate-600 text-xs">
                    <p>
                        &copy; 2026 Design Patterns Visualizer — Built with Next.js and Tailwind CSS
                    </p>
                </div>
            </footer>
        </div>
    );
}
