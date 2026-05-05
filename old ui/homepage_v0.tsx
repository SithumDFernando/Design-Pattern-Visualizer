// filepath: app/page.tsx

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getAllPatterns } from '@/lib/patterns';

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

const difficultyLabels = {
    1: 'Easy',
    2: 'Medium',
    3: 'Hard',
};

export default function Home() {
    const patterns = getAllPatterns();

    return (
        <div className="min-h-screen bg-[#0f1117]">
            {/* Header */}
            <header className="border-b border-[#2a2d3e] bg-[#1a1d27]">
                <div className="max-w-6xl mx-auto px-6 py-8">
                    <h1 className="text-4xl font-bold text-[#e2e8f0] mb-2">
                        Design Patterns Visualizer
                    </h1>
                    <p className="text-[#8892a4] text-lg">
                        Interactive visualization of the 23 Gang-of-Four design patterns
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-6 py-8">
                {patterns.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-[#8892a4] text-lg">
                            No patterns available yet. Check back soon!
                        </p>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {(['creational', 'structural', 'behavioral'] as const).map((type) => {
                            const typePatterns = patterns.filter((p) => p.metadata.type === type);

                            if (typePatterns.length === 0) return null;

                            const dotColor =
                                type === 'creational' ? 'bg-blue-500' :
                                    type === 'structural' ? 'bg-purple-500' :
                                        'bg-teal-500';

                            return (
                                <section key={type}>
                                    <h2 className="text-2xl font-semibold text-[#e2e8f0] mb-4 flex items-center gap-2">
                                        <span className={`w-3 h-3 rounded-full ${dotColor}`}></span>
                                        {typeLabels[type]} Patterns
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {typePatterns.map((pattern) => (
                                            <Link
                                                key={pattern.metadata.id}
                                                href={`/patterns/${pattern.metadata.type}/${pattern.metadata.id}`}
                                            >
                                                <Card className="bg-[#1a1d27] border-[#2a2d3e] hover:border-[#00d9b8] transition-colors cursor-pointer h-full">
                                                    <CardContent className="p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Badge className={`${typeColors[pattern.metadata.type]} border`}>
                                                                {typeLabels[pattern.metadata.type]}
                                                            </Badge>
                                                            <Badge
                                                                variant="outline"
                                                                className={
                                                                    pattern.metadata.difficulty === 1
                                                                        ? 'border-green-700 text-green-400'
                                                                        : pattern.metadata.difficulty === 2
                                                                            ? 'border-amber-700 text-amber-400'
                                                                            : 'border-red-700 text-red-400'
                                                                }
                                                            >
                                                                {difficultyLabels[pattern.metadata.difficulty]}
                                                            </Badge>
                                                        </div>
                                                        <h3 className="text-lg font-semibold text-[#e2e8f0] mb-2">
                                                            {pattern.metadata.name}
                                                        </h3>
                                                        <p className="text-sm text-[#8892a4] line-clamp-2">
                                                            {pattern.metadata.intent}
                                                        </p>
                                                    </CardContent>
                                                </Card>
                                            </Link>
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="border-t border-[#2a2d3e] bg-[#1a1d27] mt-16">
                <div className="max-w-6xl mx-auto px-6 py-6 text-center text-[#8892a4]">
                    <p>Design Patterns Visualizer — Built by <a href="https://www.linkedin.com/in/sithum-fernando/">Sithum Dulain Fernando</a> &copy; 2026</p>
                </div>
            </footer>
        </div>
    );
}
