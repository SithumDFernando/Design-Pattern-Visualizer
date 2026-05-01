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
import { prototypePattern } from './creational/prototype';
import { bridgePattern } from './structural/bridge';
import { compositePattern } from './structural/composite';
import { facadePattern } from './structural/facade';
import { flyweightPattern } from './structural/flyweight';
import { proxyPattern } from './structural/proxy';
import { chainOfResponsibilityPattern } from './behavioral/chain-of-responsibility';
import { iteratorPattern } from './behavioral/iterator';
import { mediatorPattern } from './behavioral/mediator';
import { mementoPattern } from './behavioral/memento';
import { statePattern } from './behavioral/state';
import { templateMethodPattern } from './behavioral/template-method';
import { visitorPattern } from './behavioral/visitor';
import { interpreterPattern } from './behavioral/interpreter';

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
  prototype: prototypePattern,
  bridge: bridgePattern,
  composite: compositePattern,
  facade: facadePattern,
  flyweight: flyweightPattern,
  proxy: proxyPattern,
  'chain-of-responsibility': chainOfResponsibilityPattern,
  iterator: iteratorPattern,
  mediator: mediatorPattern,
  memento: mementoPattern,
  state: statePattern,
  'template-method': templateMethodPattern,
  visitor: visitorPattern,
  interpreter: interpreterPattern,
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
  'prototype',
  'bridge',
  'composite',
  'facade',
  'flyweight',
  'proxy',
  'chain-of-responsibility',
  'iterator',
  'mediator',
  'memento',
  'state',
  'template-method',
  'visitor',
  'interpreter',
];