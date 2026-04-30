// filepath: lib/patterns/index.ts

import type { PatternDefinition } from './types';

// Import all pattern files
import { observerPattern } from './behavioral/observer';

const patterns: Record<string, PatternDefinition> = {
  observer: observerPattern,
};

export function getPattern(slug: string): PatternDefinition | undefined {
  return patterns[slug];
}

export function getAllPatterns(): PatternDefinition[] {
  return Object.values(patterns);
}

export function getPatternsByType(type: 'creational' | 'structural' | 'behavioral'): PatternDefinition[] {
  return getAllPatterns().filter((p) => p.metadata.type === type);
}

export const patternSlugs = ['observer'];