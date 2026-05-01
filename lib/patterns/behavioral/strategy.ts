import type { PatternDefinition } from '../types';

export const strategyPattern: PatternDefinition = {
  metadata: {
    id: 'strategy',
    name: 'Strategy',
    type: 'behavioral',
    difficulty: 1,
    intent: 'Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.',
    relatedPatterns: ['state', 'command', 'decorator'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'context',
        label: 'Navigator',
        role: 'client',
        fields: ['- strategy: RouteStrategy'],
        methods: ['+ setStrategy(s: RouteStrategy)', '+ buildRoute(A, B)'],
        x: 40,
        y: 40,
        width: 240,
      },
      {
        id: 'strategy_interface',
        label: 'RouteStrategy',
        role: 'interface',
        methods: ['+ buildRoute(A, B)'],
        x: 340,
        y: 40,
      },
      {
        id: 'strategy_a',
        label: 'DrivingStrategy',
        role: 'concrete',
        methods: ['+ buildRoute(A, B)'],
        x: 160,
        y: 200,
      },
      {
        id: 'strategy_b',
        label: 'WalkingStrategy',
        role: 'concrete',
        methods: ['+ buildRoute(A, B)'],
        x: 340,
        y: 200,
      },
      {
        id: 'strategy_c',
        label: 'TransitStrategy',
        role: 'concrete',
        methods: ['+ buildRoute(A, B)'],
        x: 520,
        y: 200,
      },
    ],
    edges: [
      { id: 'e1', from: 'context', to: 'strategy_interface', type: 'association', label: 'delegates to' },
      { id: 'e2', from: 'strategy_a', to: 'strategy_interface', type: 'implements' },
      { id: 'e3', from: 'strategy_b', to: 'strategy_interface', type: 'implements' },
      { id: 'e4', from: 'strategy_c', to: 'strategy_interface', type: 'implements' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'App', role: 'Client' },
      { id: 'context', label: 'Navigator', role: 'Context' },
      { id: 'strategyA', label: 'DrivingStrategy', role: 'Strategy' },
      { id: 'strategyB', label: 'WalkingStrategy', role: 'Strategy' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'context',
        message: 'setStrategy(new DrivingStrategy())',
        explanation: 'Client configures the Navigator to use the driving algorithm.',
        highlightNodes: ['context', 'strategy_a'],
        codeHighlight: { language: 'typescript', startLine: 38, endLine: 40 },
      },
      {
        id: '2',
        from: 'client',
        to: 'context',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Client requests a route to be built.',
        highlightNodes: ['context'],
        codeHighlight: { language: 'typescript', startLine: 44, endLine: 48 },
      },
      {
        id: '3',
        from: 'context',
        to: 'strategyA',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Navigator delegates the actual routing computation to the active Strategy.',
        highlightNodes: ['context', 'strategy_a'],
        codeHighlight: { language: 'typescript', startLine: 8, endLine: 10 },
      },
      {
        id: '4',
        from: 'strategyA',
        to: 'context',
        message: 'returns driving route',
        explanation: 'DrivingStrategy returns a route optimized for cars.',
        highlightNodes: ['strategy_a', 'context'],
        codeHighlight: { language: 'typescript', startLine: 8, endLine: 10 },
      },
      {
        id: '5',
        from: 'client',
        to: 'context',
        message: 'setStrategy(new WalkingStrategy())',
        explanation: 'Client dynamically swaps the behavior at runtime.',
        highlightNodes: ['context', 'strategy_b'],
        codeHighlight: { language: 'typescript', startLine: 38, endLine: 40 },
      },
      {
        id: '6',
        from: 'client',
        to: 'context',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Client makes the exact same request as before.',
        highlightNodes: ['context'],
        codeHighlight: { language: 'typescript', startLine: 44, endLine: 48 },
      },
      {
        id: '7',
        from: 'context',
        to: 'strategyB',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Navigator delegates to the new Strategy.',
        highlightNodes: ['context', 'strategy_b'],
        codeHighlight: { language: 'typescript', startLine: 14, endLine: 16 },
      },
      {
        id: '8',
        from: 'strategyB',
        to: 'context',
        message: 'returns walking route',
        explanation: 'WalkingStrategy returns a route optimized for pedestrians.',
        highlightNodes: ['strategy_b', 'context'],
        codeHighlight: { language: 'typescript', startLine: 14, endLine: 16 },
      },
    ],
  },
  codeExamples: {
    typescript: `// The Strategy interface declares operations common to all supported versions
// of some algorithm. The Context uses this interface to call the algorithm defined
// by Concrete Strategies.
interface RouteStrategy {
  buildRoute(start: string, end: string): string;
}

// Concrete Strategies implement the algorithm while following the base Strategy interface.
// The interface makes them interchangeable in the Context.
class DrivingStrategy implements RouteStrategy {
  public buildRoute(start: string, end: string): string {
    return \`Route from \${start} to \${end}: Take Highway 101 (15 mins)\`;
  }
}

class WalkingStrategy implements RouteStrategy {
  public buildRoute(start: string, end: string): string {
    return \`Route from \${start} to \${end}: Take the scenic park path (45 mins)\`;
  }
}

class TransitStrategy implements RouteStrategy {
  public buildRoute(start: string, end: string): string {
    return \`Route from \${start} to \${end}: Take Bus 42, then transfer to the Red Line (30 mins)\`;
  }
}

// The Context defines the interface of interest to clients.
class NavigatorContext {
  // The Context maintains a reference to one of the Strategy objects.
  // The Context does not know the concrete class of a strategy.
  private strategy: RouteStrategy;

  // Usually, the Context accepts a strategy through the constructor, but also
  // provides a setter to change it at runtime.
  constructor(strategy: RouteStrategy) {
    this.strategy = strategy;
  }

  public setStrategy(strategy: RouteStrategy) {
    this.strategy = strategy;
  }

  // The Context delegates some work to the Strategy object instead of
  // implementing multiple versions of the algorithm on its own.
  public executeRouting(start: string, end: string): void {
    console.log(\`[Navigator] Calculating route...\`);
    const result = this.strategy.buildRoute(start, end);
    console.log(\`[Result] \${result}\\n\`);
  }
}

// The client code picks a concrete strategy and passes it to the context.
// The client should be aware of the differences between strategies in order
// to make the right choice.
function clientCode() {
  const startLocation = "Home";
  const endLocation = "Downtown";

  console.log("Client: I want to drive to downtown.");
  const navigator = new NavigatorContext(new DrivingStrategy());
  navigator.executeRouting(startLocation, endLocation);

  console.log("Client: Traffic looks bad, let's take transit instead.");
  // Changing the strategy at runtime
  navigator.setStrategy(new TransitStrategy());
  navigator.executeRouting(startLocation, endLocation);

  console.log("Client: The weather is nice, I have time to walk.");
  // Changing the strategy again
  navigator.setStrategy(new WalkingStrategy());
  navigator.executeRouting(startLocation, endLocation);
}

clientCode();
`,
  },
};
