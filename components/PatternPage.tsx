// filepath: components/PatternPage.tsx

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ClassDiagram } from './ClassDiagram';
import { SequenceDiagram } from './SequenceDiagram';
import { CodeSandbox } from './CodeSandbox';
import { usePatternStepper } from '@/hooks/usePatternStepper';
import type { PatternDefinition, ClassNode } from '@/lib/patterns/types';

interface PatternPageProps {
  pattern: PatternDefinition;
}

const difficultyColors = {
  1: 'bg-green-900/50 text-green-400 border-green-700',
  2: 'bg-amber-900/50 text-amber-400 border-amber-700',
  3: 'bg-red-900/50 text-red-400 border-red-700',
};

const typeColors = {
  creational: 'bg-blue-900/50 text-blue-400 border-blue-700',
  structural: 'bg-purple-900/50 text-purple-400 border-purple-700',
  behavioral: 'bg-teal-900/50 text-teal-400 border-teal-700',
};

export function PatternPage({ pattern }: PatternPageProps) {
  const [selectedNode, setSelectedNode] = useState<ClassNode | null>(null);
  const { currentStep, total, canNext, canPrev, next, prev } = usePatternStepper(
    pattern.runtimeSequence.steps
  );
  const currentStepData = pattern.runtimeSequence.steps[currentStep];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-[#e2e8f0]">{pattern.metadata.name}</h1>
          <Badge className={typeColors[pattern.metadata.type]}>{pattern.metadata.type}</Badge>
          <Badge className={difficultyColors[pattern.metadata.difficulty]}>
            Level {pattern.metadata.difficulty}
          </Badge>
        </div>
        <p className="text-[#8892a4] text-lg">{pattern.metadata.intent}</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="structure" className="w-full">
        <TabsList className="bg-[#1a1d27] border border-[#2a2d3e]">
          <TabsTrigger value="structure">
            Structure
          </TabsTrigger>
          <TabsTrigger value="runtime">
            Runtime Sequence
          </TabsTrigger>
          {pattern.beforeAfter && (
            <TabsTrigger value="beforeafter">
              Before / After
            </TabsTrigger>
          )}
        </TabsList>

        {/* Structure Tab */}
        <TabsContent value="structure" className="mt-4">
          <Card className="bg-[#1a1d27] border-[#2a2d3e]">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 min-w-0 overflow-x-auto">
                  <ClassDiagram
                    nodes={pattern.structureDiagram.nodes}
                    edges={pattern.structureDiagram.edges}
                    onNodeClick={setSelectedNode}
                  />
                </div>
                {selectedNode && (
                  <div className="w-full lg:w-64 flex-shrink-0 p-4 bg-[#222536] rounded-lg border border-[#2a2d3e]">
                    <h3 className="font-semibold text-[#e2e8f0] mb-2">{selectedNode.label}</h3>
                    <p className="text-sm text-[#8892a4] mb-3">«{selectedNode.role}»</p>
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs text-[#6b7280] uppercase">Methods</span>
                        <ul className="mt-1 space-y-1">
                          {selectedNode.methods.map((m, i) => (
                            <li key={i} className="text-sm text-[#a0a8b8] font-mono">
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {selectedNode.fields && (
                        <div>
                          <span className="text-xs text-[#6b7280] uppercase">Fields</span>
                          <ul className="mt-1 space-y-1">
                            {selectedNode.fields.map((f, i) => (
                              <li key={i} className="text-sm text-[#6b7280] font-mono">
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Runtime Tab */}
        <TabsContent value="runtime" className="mt-4">
          <Card className="bg-[#1a1d27] border-[#2a2d3e]">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 min-w-0 overflow-x-auto">
                  <ClassDiagram
                    nodes={pattern.structureDiagram.nodes}
                    edges={pattern.structureDiagram.edges}
                    activeNodeIds={currentStepData?.highlightNodes || []}
                  />
                </div>
                <div className="w-full lg:w-80 flex-shrink-0 space-y-4">
                  <SequenceDiagram
                    actors={pattern.runtimeSequence.actors}
                    steps={pattern.runtimeSequence.steps}
                    currentStep={currentStep}
                  />
                  {/* Step Controls */}
                  <div className="flex items-center justify-between gap-2 p-4 bg-[#222536] rounded-lg flex-wrap">
                    <Button
                      variant="outline"
                      onClick={prev}
                      disabled={!canPrev}
                      className="border-[#2a2d3e] text-[#e2e8f0] hover:bg-[#2a2d3e] disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Previous
                    </Button>
                    <span className="text-[#8892a4] text-sm">
                      Step {currentStep + 1} of {total}
                    </span>
                    <Button
                      variant="outline"
                      onClick={next}
                      disabled={!canNext}
                      className="border-[#2a2d3e] text-[#e2e8f0] hover:bg-[#2a2d3e] disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      Next
                    </Button>
                  </div>
                  {currentStepData && (
                    <div className="p-4 bg-[#00d9b8]/10 rounded-lg border border-[#00d9b8]">
                      <p className="text-[#e2e8f0] font-medium">{currentStepData.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Before/After Tab */}
        {pattern.beforeAfter && (
          <TabsContent value="beforeafter" className="mt-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-[#1a1d27] border-[#2a2d3e]">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-[#e2e8f0] mb-4">Before</h3>
                  <p className="text-[#8892a4] mb-4">{pattern.beforeAfter.before.description}</p>
                  <ClassDiagram
                    nodes={pattern.beforeAfter.before.nodes}
                    edges={pattern.beforeAfter.before.edges}
                  />
                </CardContent>
              </Card>
              <Card className="bg-[#1a1d27] border-[#2a2d3e]">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-[#e2e8f0] mb-4">After</h3>
                  <p className="text-[#8892a4] mb-4">{pattern.beforeAfter.after.description}</p>
                  <ClassDiagram
                    nodes={pattern.beforeAfter.after.nodes}
                    edges={pattern.beforeAfter.after.edges}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>

      {/* Code Examples */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-[#e2e8f0]">Code Examples</h2>
        <CodeSandbox codeExamples={pattern.codeExamples} />
      </div>

      {/* Related Patterns */}
      {pattern.metadata.relatedPatterns.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-[#e2e8f0] flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-[#00d9b8]"></span>
            Related Patterns
          </h2>
          <div className="flex gap-2 flex-wrap">
            {pattern.metadata.relatedPatterns.map((relatedId) => (
              <Link
                key={relatedId}
                href={`/patterns/${pattern.metadata.type}/${relatedId}`}
              >
                <Badge
                  className="cursor-pointer hover:bg-[#00d9b8] hover:text-[#0f1117] transition-colors"
                >
                  {relatedId}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}