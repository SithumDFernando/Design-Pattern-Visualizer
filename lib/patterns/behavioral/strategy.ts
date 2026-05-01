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
        codeHighlight: {
          typescript: { startLine: 38, endLine: 40 },
          python: { startLine: 33, endLine: 34 },
          java: { startLine: 44, endLine: 44 },
          cpp: { startLine: 49, endLine: 49 },
          go: { startLine: 39, endLine: 39 }
        },
      },
      {
        id: '2',
        from: 'client',
        to: 'context',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Client requests a route to be built.',
        highlightNodes: ['context'],
        codeHighlight: {
          typescript: { startLine: 44, endLine: 48 },
          python: { startLine: 34, endLine: 34 },
          java: { startLine: 45, endLine: 45 },
          cpp: { startLine: 50, endLine: 50 },
          go: { startLine: 40, endLine: 40 }
        },
      },
      {
        id: '3',
        from: 'context',
        to: 'strategyA',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Navigator delegates the actual routing computation to the active Strategy.',
        highlightNodes: ['context', 'strategy_a'],
        codeHighlight: {
          typescript: { startLine: 8, endLine: 10 },
          python: { startLine: 28, endLine: 29 },
          java: { startLine: 35, endLine: 37 },
          cpp: { startLine: 42, endLine: 44 },
          go: { startLine: 32, endLine: 35 }
        },
      },
      {
        id: '4',
        from: 'strategyA',
        to: 'context',
        message: 'returns driving route',
        explanation: 'DrivingStrategy returns a route optimized for cars.',
        highlightNodes: ['strategy_a', 'context'],
        codeHighlight: {
          typescript: { startLine: 8, endLine: 10 },
          python: { startLine: 8, endLine: 9 },
          java: { startLine: 6, endLine: 8 },
          cpp: { startLine: 13, endLine: 15 },
          go: { startLine: 10, endLine: 12 }
        },
      },
      {
        id: '5',
        from: 'client',
        to: 'context',
        message: 'setStrategy(new WalkingStrategy())',
        explanation: 'Client dynamically swaps the behavior at runtime.',
        highlightNodes: ['context', 'strategy_b'],
        codeHighlight: {
          typescript: { startLine: 38, endLine: 40 },
          python: { startLine: 36, endLine: 36 },
          java: { startLine: 47, endLine: 47 },
          cpp: { startLine: 52, endLine: 52 },
          go: { startLine: 42, endLine: 42 }
        },
      },
      {
        id: '6',
        from: 'client',
        to: 'context',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Client makes the exact same request as before.',
        highlightNodes: ['context'],
        codeHighlight: {
          typescript: { startLine: 44, endLine: 48 },
          python: { startLine: 37, endLine: 37 },
          java: { startLine: 48, endLine: 48 },
          cpp: { startLine: 53, endLine: 53 },
          go: { startLine: 43, endLine: 43 }
        },
      },
      {
        id: '7',
        from: 'context',
        to: 'strategyB',
        message: 'buildRoute("Home", "Work")',
        explanation: 'Navigator delegates to the new Strategy.',
        highlightNodes: ['context', 'strategy_b'],
        codeHighlight: {
          typescript: { startLine: 14, endLine: 16 },
          python: { startLine: 28, endLine: 29 },
          java: { startLine: 35, endLine: 37 },
          cpp: { startLine: 42, endLine: 44 },
          go: { startLine: 32, endLine: 35 }
        },
      },
      {
        id: '8',
        from: 'strategyB',
        to: 'context',
        message: 'returns walking route',
        explanation: 'WalkingStrategy returns a route optimized for pedestrians.',
        highlightNodes: ['strategy_b', 'context'],
        codeHighlight: {
          typescript: { startLine: 14, endLine: 16 },
          python: { startLine: 12, endLine: 13 },
          java: { startLine: 12, endLine: 14 },
          cpp: { startLine: 20, endLine: 22 },
          go: { startLine: 15, endLine: 17 }
        },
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
    python: `from abc import ABC, abstractmethod

class RouteStrategy(ABC):
    @abstractmethod
    def build_route(self, start: str, end: str) -> str: pass

class DrivingStrategy(RouteStrategy):
    def build_route(self, start: str, end: str) -> str:
        return f"Route from {start} to {end}: Take Highway 101 (15 mins)"

class WalkingStrategy(RouteStrategy):
    def build_route(self, start: str, end: str) -> str:
        return f"Route from {start} to {end}: Take the scenic park path (45 mins)"

class TransitStrategy(RouteStrategy):
    def build_route(self, start: str, end: str) -> str:
        return f"Route from {start} to {end}: Take Bus 42 (30 mins)"

class NavigatorContext:
    def __init__(self, strategy: RouteStrategy):
        self.strategy = strategy

    def set_strategy(self, strategy: RouteStrategy):
        self.strategy = strategy

    def execute_routing(self, start: str, end: str):
        print("[Navigator] Calculating route...")
        result = self.strategy.build_route(start, end)
        print(f"[Result] {result}\\n")

def client_code():
    start_loc, end_loc = "Home", "Downtown"
    navigator = NavigatorContext(DrivingStrategy())
    navigator.execute_routing(start_loc, end_loc)
    
    navigator.set_strategy(WalkingStrategy())
    navigator.execute_routing(start_loc, end_loc)`,
    java: `interface RouteStrategy {
    String buildRoute(String start, String end);
}

class DrivingStrategy implements RouteStrategy {
    public String buildRoute(String start, String end) {
        return "Route from " + start + " to " + end + ": Take Highway 101 (15 mins)";
    }
}

class WalkingStrategy implements RouteStrategy {
    public String buildRoute(String start, String end) {
        return "Route from " + start + " to " + end + ": Take the scenic park path (45 mins)";
    }
}

class TransitStrategy implements RouteStrategy {
    public String buildRoute(String start, String end) {
        return "Route from " + start + " to " + end + ": Take Bus 42 (30 mins)";
    }
}

class NavigatorContext {
    private RouteStrategy strategy;

    public NavigatorContext(RouteStrategy strategy) {
        this.strategy = strategy;
    }

    public void setStrategy(RouteStrategy strategy) {
        this.strategy = strategy;
    }

    public void executeRouting(String start, String end) {
        System.out.println("[Navigator] Calculating route...");
        String result = strategy.buildRoute(start, end);
        System.out.println("[Result] " + result + "\\n");
    }
}

public class Main {
    public static void main(String[] args) {
        String start = "Home", end = "Downtown";
        NavigatorContext navigator = new NavigatorContext(new DrivingStrategy());
        navigator.executeRouting(start, end);
        
        navigator.setStrategy(new WalkingStrategy());
        navigator.executeRouting(start, end);
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <memory>

class RouteStrategy {
public:
    virtual ~RouteStrategy() = default;
    virtual std::string buildRoute(const std::string& start, const std::string& end) = 0;
};

class DrivingStrategy : public RouteStrategy {
public:
    std::string buildRoute(const std::string& start, const std::string& end) override {
        return "Route from " + start + " to " + end + ": Take Highway 101 (15 mins)";
    }
};

class WalkingStrategy : public RouteStrategy {
public:
    std::string buildRoute(const std::string& start, const std::string& end) override {
        return "Route from " + start + " to " + end + ": Take the scenic park path (45 mins)";
    }
};

class TransitStrategy : public RouteStrategy {
public:
    std::string buildRoute(const std::string& start, const std::string& end) override {
        return "Route from " + start + " to " + end + ": Take Bus 42 (30 mins)";
    }
};

class NavigatorContext {
    std::shared_ptr<RouteStrategy> strategy;
public:
    NavigatorContext(std::shared_ptr<RouteStrategy> s) : strategy(s) {}

    void setStrategy(std::shared_ptr<RouteStrategy> s) {
        strategy = s;
    }

    void executeRouting(const std::string& start, const std::string& end) {
        std::cout << "[Navigator] Calculating route...\\n";
        std::cout << "[Result] " << strategy->buildRoute(start, end) << "\\n\\n";
    }
};

int main() {
    std::string start = "Home", end = "Downtown";
    NavigatorContext navigator(std::make_shared<DrivingStrategy>());
    navigator.executeRouting(start, end);
    
    navigator.setStrategy(std::make_shared<WalkingStrategy>());
    navigator.executeRouting(start, end);
}`,
    go: `package main

import "fmt"

type RouteStrategy interface {
	BuildRoute(start, end string) string
}

type DrivingStrategy struct{}
func (s *DrivingStrategy) BuildRoute(start, end string) string {
	return fmt.Sprintf("Route from %s to %s: Take Highway 101 (15 mins)", start, end)
}

type WalkingStrategy struct{}
func (s *WalkingStrategy) BuildRoute(start, end string) string {
	return fmt.Sprintf("Route from %s to %s: Take the scenic park path (45 mins)", start, end)
}

type TransitStrategy struct{}
func (s *TransitStrategy) BuildRoute(start, end string) string {
	return fmt.Sprintf("Route from %s to %s: Take Bus 42 (30 mins)", start, end)
}

type NavigatorContext struct {
	strategy RouteStrategy
}

func (n *NavigatorContext) SetStrategy(s RouteStrategy) {
	n.strategy = s
}

func (n *NavigatorContext) ExecuteRouting(start, end string) {
	fmt.Println("[Navigator] Calculating route...")
	fmt.Printf("[Result] %s\\n\\n", n.strategy.BuildRoute(start, end))
}

func main() {
	start, end := "Home", "Downtown"
	navigator := &NavigatorContext{strategy: &DrivingStrategy{}}
	navigator.ExecuteRouting(start, end)

	navigator.SetStrategy(&WalkingStrategy{})
	navigator.ExecuteRouting(start, end)
}
`
  },
};
