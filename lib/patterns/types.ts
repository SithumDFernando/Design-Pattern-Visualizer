// filepath: lib/patterns/types.ts

/**
 * Type definitions for Design Patterns Visualizer
 * Based on SPEC_DATA_SCHEMA.md
 */

// ==================== Core Types ====================

export type PatternType = 'creational' | 'structural' | 'behavioral';
export type Difficulty = 1 | 2 | 3;
export type NodeRole = 'abstract' | 'concrete' | 'client' | 'interface';
export type EdgeType = 'extends' | 'implements' | 'uses' | 'creates' | 'association';

export interface ClassNode {
  id: string;
  label: string;
  role: NodeRole;
  methods: string[];
  fields?: string[];
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface ClassEdge {
  id: string;
  from: string;
  to: string;
  type: EdgeType;
  label?: string;
}

export interface Actor {
  id: string;
  label: string;
  role: string;
}

export interface LineRange {
  startLine: number;
  endLine: number;
}

export interface CodeHighlight {
  typescript?: LineRange;
  python?: LineRange;
  java?: LineRange;
  cpp?: LineRange;
  go?: LineRange;
}

export interface Step {
  id: string;
  from: string;
  to: string;
  message: string;
  explanation: string;
  highlightNodes: string[];
  codeHighlight?: CodeHighlight;
}

export interface StructureDiagram {
  nodes: ClassNode[];
  edges: ClassEdge[];
}

export interface RuntimeSequence {
  actors: Actor[];
  steps: Step[];
}

export interface BeforeAfter {
  before: {
    description: string;
    nodes: ClassNode[];
    edges: ClassEdge[];
  };
  after: {
    description: string;
    nodes: ClassNode[];
    edges: ClassEdge[];
  };
}

export interface CodeExamples {
  typescript?: string;
  python?: string;
  java?: string;
  cpp?: string;
  go?: string;
}

export interface PatternMetadata {
  id: string;
  name: string;
  type: PatternType;
  difficulty: Difficulty;
  intent: string;
  relatedPatterns: string[];
}

export interface PatternDefinition {
  metadata: PatternMetadata;
  structureDiagram: StructureDiagram;
  runtimeSequence: RuntimeSequence;
  beforeAfter?: BeforeAfter;
  codeExamples: CodeExamples;
}

// ==================== Helper Types ====================

export interface PatternStepperState {
  currentStep: number;
  total: number;
  canNext: boolean;
  canPrev: boolean;
}

// ==================== Component Props ====================

export interface ClassDiagramProps {
  nodes: ClassNode[];
  edges: ClassEdge[];
  activeNodeIds?: string[];
  onNodeClick?: (node: ClassNode) => void;
}

export interface SequenceDiagramProps {
  actors: Actor[];
  steps: Step[];
  currentStep: number;
}

export interface CodeSandboxProps {
  codeExamples: CodeExamples;
}