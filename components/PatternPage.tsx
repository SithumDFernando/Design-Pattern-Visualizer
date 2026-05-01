// filepath: components/PatternPage.tsx

'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { ClassDiagram } from './ClassDiagram';
import { SequenceDiagram } from './SequenceDiagram';
import { CodeSandbox } from './CodeSandbox';
import { HomeButton } from './HomeButton';
import { CircuitDecoration } from './CircuitDecoration';
import { ComingSoon } from './ComingSoon';
import { usePatternStepper } from '@/hooks/usePatternStepper';
import type { PatternDefinition, ClassNode } from '@/lib/patterns/types';

interface PatternPageProps {
  pattern: PatternDefinition;
}

type ViewMode = 'structure' | 'sequence' | 'before-after';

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

const badgeLabels: Record<ViewMode, Record<string, string>> = {
  structure: {
    creational: 'Creational',
    structural: 'Structural',
    behavioral: 'Behavioral',
  },
  sequence: {
    creational: 'Sequence Interaction',
    structural: 'Sequence Interaction',
    behavioral: 'Sequence Interaction',
  },
  'before-after': {
    creational: 'Before / After',
    structural: 'Before / After',
    behavioral: 'Before / After',
  },
};

export function PatternPage({ pattern }: PatternPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('structure');
  const [selectedNode, setSelectedNode] = useState<ClassNode | null>(null);
  const stepper = usePatternStepper(pattern.runtimeSequence.steps);

  const currentStepData = pattern.runtimeSequence.steps[stepper.currentStep];

  // Get code highlight from current step (only in sequence mode)
  const codeHighlight = viewMode === 'sequence' ? currentStepData?.codeHighlight : undefined;

  // Dynamic badge text based on view mode
  const badgeText = badgeLabels[viewMode]?.[pattern.metadata.type] || pattern.metadata.type;
  const badgeClass = viewMode === 'sequence'
    ? 'bg-teal-900/50 text-teal-400 border-teal-700'
    : typeColors[pattern.metadata.type];

  return (
    <div className="relative min-h-screen">
      {/* Circuit board decoration */}
      <CircuitDecoration />

      <div className="max-w-[1400px] mx-auto p-6 space-y-5 relative z-10">
        {/* Home Button */}
        <HomeButton />

        {/* Header */}
        <div className="space-y-2 mt-2">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold text-[#e2e8f0] tracking-tight">
              {pattern.metadata.name}
            </h1>
            <Badge className={`${badgeClass} border text-sm px-3 py-1`}>
              {badgeText}
            </Badge>
          </div>
          <p className="text-[#8892a4] text-lg leading-relaxed">
            {pattern.metadata.intent}
          </p>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Left Column: Architecture Panel */}
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="cyber-panel flex-1 flex flex-col">
              {/* Panel Header with inline toggle */}
              <div className="panel-header">
                <h3>Architecture</h3>
                <div className="view-toggle">
                  <button
                    className={viewMode === 'structure' ? 'active' : ''}
                    onClick={() => setViewMode('structure')}
                  >
                    Structure
                  </button>
                  <button
                    className={viewMode === 'sequence' ? 'active' : ''}
                    onClick={() => setViewMode('sequence')}
                  >
                    Sequence
                  </button>
                  <button
                    className={viewMode === 'before-after' ? 'active' : ''}
                    onClick={() => setViewMode('before-after')}
                  >
                    B / A
                  </button>
                </div>
              </div>

              {/* Architecture Content */}
              <div className="flex-1 p-4 overflow-auto">
                {/* Structure View */}
                {viewMode === 'structure' && (
                  <div className="flex flex-col gap-4">
                    <div className="overflow-x-auto">
                      <ClassDiagram
                        nodes={pattern.structureDiagram.nodes}
                        edges={pattern.structureDiagram.edges}
                        onNodeClick={setSelectedNode}
                      />
                    </div>
                    {/* Node detail panel */}
                    {selectedNode && (
                      <div className="p-4 bg-[#222536] rounded-lg border border-[#2a2d3e]">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-[#e2e8f0]">{selectedNode.label}</h4>
                          <button
                            onClick={() => setSelectedNode(null)}
                            className="text-[#8892a4] hover:text-[#e2e8f0] transition-colors"
                          >
                            ✕
                          </button>
                        </div>
                        <p className="text-sm text-[#8892a4] mb-3">«{selectedNode.role}»</p>
                        <div className="space-y-2">
                          <div>
                            <span className="text-xs text-[#6b7280] uppercase tracking-wider">Methods</span>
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
                              <span className="text-xs text-[#6b7280] uppercase tracking-wider">Fields</span>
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
                )}

                {/* Sequence View */}
                {viewMode === 'sequence' && (
                  <div className="flex flex-col gap-4">
                    <div className="overflow-x-auto">
                      <SequenceDiagram
                        actors={pattern.runtimeSequence.actors}
                        steps={pattern.runtimeSequence.steps}
                        currentStep={stepper.currentStep}
                      />
                    </div>
                  </div>
                )}

                {/* Before/After View */}
                {viewMode === 'before-after' && (
                  <ComingSoon />
                )}
              </div>

              {/* Step Controls — only in sequence mode */}
              {viewMode === 'sequence' && (
                <div className="p-4 space-y-3 border-t border-[#2a2d3e]">
                  {/* Media player controls */}
                  <div className="step-controls">
                    {/* Skip to start */}
                    <button
                      className="step-btn"
                      onClick={stepper.skipToStart}
                      title="Skip to start"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                        <rect x="1" y="2" width="2" height="10" />
                        <path d="M12 2L5 7L12 12V2Z" />
                      </svg>
                    </button>

                    {/* Previous */}
                    <button
                      className="step-btn"
                      onClick={stepper.prev}
                      disabled={!stepper.canPrev}
                      title="Previous step"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                        <path d="M11 2L4 7L11 12V2Z" />
                        <rect x="2" y="2" width="2" height="10" />
                      </svg>
                    </button>

                    {/* Play / Pause */}
                    <button
                      className="step-btn play-btn"
                      onClick={stepper.isPlaying ? stepper.pause : stepper.play}
                      title={stepper.isPlaying ? 'Pause' : 'Play'}
                    >
                      {stepper.isPlaying ? (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <rect x="3" y="2" width="4" height="12" rx="1" />
                          <rect x="9" y="2" width="4" height="12" rx="1" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M4 2L13 8L4 14V2Z" />
                        </svg>
                      )}
                    </button>

                    {/* Next */}
                    <button
                      className="step-btn"
                      onClick={stepper.next}
                      disabled={!stepper.canNext}
                      title="Next step"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                        <path d="M3 2L10 7L3 12V2Z" />
                        <rect x="10" y="2" width="2" height="10" />
                      </svg>
                    </button>

                    {/* Skip to end */}
                    <button
                      className="step-btn"
                      onClick={stepper.skipToEnd}
                      title="Skip to end"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                        <path d="M2 2L9 7L2 12V2Z" />
                        <rect x="11" y="2" width="2" height="10" />
                      </svg>
                    </button>

                    {/* Stop */}
                    <button
                      className="step-btn"
                      onClick={stepper.stop}
                      title="Stop and reset"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                        <rect x="2" y="2" width="10" height="10" rx="1" />
                      </svg>
                    </button>

                    {/* Step counter */}
                    <span className="step-counter">
                      Step {stepper.currentStep + 1} of {stepper.total}
                    </span>

                    {/* Speed selector */}
                    <div className="speed-selector">
                      {[1000, 2000, 3000].map((speed) => (
                        <button
                          key={speed}
                          className={`speed-btn ${stepper.playbackSpeed === speed ? 'active' : ''}`}
                          onClick={() => stepper.setPlaybackSpeed(speed)}
                        >
                          {speed / 1000}s
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Explanation card */}
                  {currentStepData && (
                    <div className="explanation-card">
                      <p>{currentStepData.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Code Examples */}
          <div className="w-full lg:w-[45%] flex-shrink-0">
            <div className="flex flex-col h-full">
              <h3 className="text-sm font-semibold text-[#e2e8f0] mb-2 tracking-wide">
                Code Examples
              </h3>
              <div className="flex-1 min-h-[400px]">
                <CodeSandbox
                  codeExamples={pattern.codeExamples}
                  highlightLines={codeHighlight ? {
                    startLine: codeHighlight.startLine,
                    endLine: codeHighlight.endLine,
                  } : undefined}
                  activeLanguage={codeHighlight?.language}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Related Patterns */}
        {pattern.metadata.relatedPatterns.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-[#2a2d3e]/50">
            <h2 className="text-sm font-semibold text-[#8892a4] uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d9b8]" />
              Related Patterns
            </h2>
            <div className="flex gap-2 flex-wrap">
              {pattern.metadata.relatedPatterns.map((relatedId) => (
                <a
                  key={relatedId}
                  href={`/patterns/${pattern.metadata.type}/${relatedId}`}
                  className="px-3 py-1.5 rounded-lg text-sm bg-[#1a1d27] border border-[#2a2d3e] text-[#8892a4] hover:text-[#00d9b8] hover:border-[#00d9b8] transition-all cursor-pointer"
                >
                  {relatedId}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}