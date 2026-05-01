// filepath: lib/patterns/index.ts

import type { PatternDefinition } from './types';

// Import all pattern files
import { observerPattern } from './behavioral/observer';
import { singletonPattern } from './creational/singleton';
import { builderPattern } from './creational/builder';
import { factoryPattern } from './creational/factory';
import { abstractFactoryPattern } from './creational/abstract-factory';
import { decoratorPattern } from './structural/decorator';
import { adapterPattern } from './structural/adapter';
import { strategyPattern } from './behavioral/strategy';
import { commandPattern } from './behavioral/command';

const patterns: Record<string, PatternDefinition> = {
  observer: observerPattern,
  singleton: singletonPattern,
  builder: builderPattern,
  factory: factoryPattern,
  'abstract-factory': abstractFactoryPattern,
  decorator: decoratorPattern,
  adapter: adapterPattern,
  strategy: strategyPattern,
  command: commandPattern,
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

export const patternSlugs = [
  'observer',
  'singleton',
  'builder',
  'factory',
  'abstract-factory',
  'decorator',
  'adapter',
  'strategy',
  'command',
];