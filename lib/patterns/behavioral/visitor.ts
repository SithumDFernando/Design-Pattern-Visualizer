import type { PatternDefinition } from '../types';

export const visitorPattern: PatternDefinition = {
  metadata: {
    id: 'visitor',
    name: 'Visitor',
    type: 'behavioral',
    difficulty: 3,
    intent: 'Lets you separate algorithms from the objects on which they operate.',
    relatedPatterns: ['composite', 'iterator'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'visitor',
        label: 'Visitor',
        role: 'interface',
        methods: ['+ visitElementA(a)', '+ visitElementB(b)'],
        x: 520,
        y: 80,
      },
      {
        id: 'concrete-visitor',
        label: 'ConcreteVisitor1',
        role: 'concrete',
        methods: ['+ visitElementA(a)', '+ visitElementB(b)'],
        x: 520,
        y: 220,
      },
      {
        id: 'component',
        label: 'Element',
        role: 'interface',
        methods: ['+ accept(v: Visitor)'],
        x: 160,
        y: 80,
      },
      {
        id: 'concrete-a',
        label: 'ConcreteElementA',
        role: 'concrete',
        methods: ['+ accept(v: Visitor)', '+ methodA()'],
        x: 40,
        y: 220,
      },
      {
        id: 'concrete-b',
        label: 'ConcreteElementB',
        role: 'concrete',
        methods: ['+ accept(v: Visitor)', '+ methodB()'],
        x: 280,
        y: 220,
      },
      {
        id: 'client',
        label: 'Client',
        role: 'client',
        methods: [],
        x: 280,
        y: -20,
      },
    ],
    edges: [
      { id: 'impl-vis', from: 'concrete-visitor', to: 'visitor', type: 'implements' },
      { id: 'impl-a', from: 'concrete-a', to: 'component', type: 'implements' },
      { id: 'impl-b', from: 'concrete-b', to: 'component', type: 'implements' },
      { id: 'use1', from: 'client', to: 'visitor', type: 'uses' },
      { id: 'use2', from: 'client', to: 'component', type: 'uses' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'compA', label: 'ElementA', role: 'Element' },
      { id: 'compB', label: 'ElementB', role: 'Element' },
      { id: 'visitor1', label: 'Visitor1', role: 'Visitor' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'compA',
        message: 'accept(visitor1)',
        explanation: 'Client iterates over elements and passes the visitor to ElementA.',
        highlightNodes: ['client', 'concrete-a'],
        codeHighlight: {"typescript":{"startLine":6,"endLine":8},"python":{"startLine":18,"endLine":20},"java":{"startLine":1,"endLine":2},"cpp":{"startLine":5,"endLine":8},"go":{"startLine":53,"endLine":55}}
      },
      {
        id: '2',
        from: 'compA',
        to: 'visitor1',
        message: 'visitElementA(this)',
        explanation: 'ElementA performs Double Dispatch by calling the visitor method corresponding to its exact class.',
        highlightNodes: ['concrete-a', 'concrete-visitor'],
        codeHighlight: {"typescript":{"startLine":6,"endLine":8},"python":{"startLine":25,"endLine":27},"java":{"startLine":14,"endLine":17},"cpp":{"startLine":22,"endLine":24},"go":{"startLine":16,"endLine":18}}
      },
      {
        id: '3',
        from: 'visitor1',
        to: 'compA',
        message: 'return',
        explanation: 'Visitor1 safely accesses ElementA specific methods to execute its algorithm.',
        highlightNodes: ['concrete-visitor'],
        codeHighlight: {"typescript":{"startLine":31,"endLine":33},"python":{"startLine":34,"endLine":35},"java":{"startLine":34,"endLine":37},"cpp":{"startLine":43,"endLine":45},"go":{"startLine":35,"endLine":37}}
      },
      {
        id: '4',
        from: 'client',
        to: 'compB',
        message: 'accept(visitor1)',
        explanation: 'Client continues iteration, passing the same visitor to ElementB.',
        highlightNodes: ['client', 'concrete-b'],
        codeHighlight: {"typescript":{"startLine":6,"endLine":7},"python":{"startLine":18,"endLine":20},"java":{"startLine":1,"endLine":2},"cpp":{"startLine":5,"endLine":8},"go":{"startLine":53,"endLine":55}}
      },
      {
        id: '5',
        from: 'compB',
        to: 'visitor1',
        message: 'visitElementB(this)',
        explanation: 'ElementB performs Double Dispatch calling visitElementB().',
        highlightNodes: ['concrete-b', 'concrete-visitor'],
        codeHighlight: {"typescript":{"startLine":16,"endLine":18},"python":{"startLine":29,"endLine":31},"java":{"startLine":24,"endLine":27},"cpp":{"startLine":31,"endLine":33},"go":{"startLine":25,"endLine":27}}
      },
      {
        id: '6',
        from: 'visitor1',
        to: 'compB',
        message: 'return',
        explanation: 'Visitor1 executes the B-specific algorithm and returns.',
        highlightNodes: ['concrete-visitor'],
        codeHighlight: {"typescript":{"startLine":35,"endLine":37},"python":{"startLine":37,"endLine":38},"java":{"startLine":38,"endLine":41},"cpp":{"startLine":46,"endLine":48},"go":{"startLine":39,"endLine":41}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Component {
  accept(visitor: Visitor): void;
}

class ConcreteComponentA implements Component {
  public accept(visitor: Visitor): void {
    visitor.visitConcreteComponentA(this);
  }

  public exclusiveMethodOfConcreteComponentA(): string {
    return 'A';
  }
}

class ConcreteComponentB implements Component {
  public accept(visitor: Visitor): void {
    visitor.visitConcreteComponentB(this);
  }

  public specialMethodOfConcreteComponentB(): string {
    return 'B';
  }
}

interface Visitor {
  visitConcreteComponentA(element: ConcreteComponentA): void;
  visitConcreteComponentB(element: ConcreteComponentB): void;
}

class ConcreteVisitor1 implements Visitor {
  public visitConcreteComponentA(element: ConcreteComponentA): void {
    console.log(\`\${element.exclusiveMethodOfConcreteComponentA()} + ConcreteVisitor1\`);
  }

  public visitConcreteComponentB(element: ConcreteComponentB): void {
    console.log(\`\${element.specialMethodOfConcreteComponentB()} + ConcreteVisitor1\`);
  }
}

class ConcreteVisitor2 implements Visitor {
  public visitConcreteComponentA(element: ConcreteComponentA): void {
    console.log(\`\${element.exclusiveMethodOfConcreteComponentA()} + ConcreteVisitor2\`);
  }

  public visitConcreteComponentB(element: ConcreteComponentB): void {
    console.log(\`\${element.specialMethodOfConcreteComponentB()} + ConcreteVisitor2\`);
  }
}

function clientCode(components: Component[], visitor: Visitor) {
  for (const component of components) {
    component.accept(visitor);
  }
}

const components = [
  new ConcreteComponentA(),
  new ConcreteComponentB(),
];

console.log('The client code works with all visitors via the base Visitor interface:');
const visitor1 = new ConcreteVisitor1();
clientCode(components, visitor1);

console.log('\\nIt allows the same client code to work with different types of visitors:');
const visitor2 = new ConcreteVisitor2();
clientCode(components, visitor2);`,
    python: `from abc import ABC, abstractmethod
from typing import List

class Component(ABC):
    @abstractmethod
    def accept(self, visitor: 'Visitor') -> None:
        pass

class ConcreteComponentA(Component):
    def accept(self, visitor: 'Visitor') -> None:
        visitor.visit_concrete_component_a(self)

    def exclusive_method_of_concrete_component_a(self) -> str:
        return "A"

class ConcreteComponentB(Component):
    def accept(self, visitor: 'Visitor') -> None:
        visitor.visit_concrete_component_b(self)

    def special_method_of_concrete_component_b(self) -> str:
        return "B"

class Visitor(ABC):
    @abstractmethod
    def visit_concrete_component_a(self, element: ConcreteComponentA) -> None:
        pass

    @abstractmethod
    def visit_concrete_component_b(self, element: ConcreteComponentB) -> None:
        pass

class ConcreteVisitor1(Visitor):
    def visit_concrete_component_a(self, element: ConcreteComponentA) -> None:
        print(f"{element.exclusive_method_of_concrete_component_a()} + ConcreteVisitor1")

    def visit_concrete_component_b(self, element: ConcreteComponentB) -> None:
        print(f"{element.special_method_of_concrete_component_b()} + ConcreteVisitor1")

class ConcreteVisitor2(Visitor):
    def visit_concrete_component_a(self, element: ConcreteComponentA) -> None:
        print(f"{element.exclusive_method_of_concrete_component_a()} + ConcreteVisitor2")

    def visit_concrete_component_b(self, element: ConcreteComponentB) -> None:
        print(f"{element.special_method_of_concrete_component_b()} + ConcreteVisitor2")

def client_code(components: List[Component], visitor: Visitor) -> None:
    for component in components:
        component.accept(visitor)

if __name__ == "__main__":
    components = [ConcreteComponentA(), ConcreteComponentB()]

    print("The client code works with all visitors via the base Visitor interface:")
    visitor1 = ConcreteVisitor1()
    client_code(components, visitor1)

    print("\\nIt allows the same client code to work with different types of visitors:")
    visitor2 = ConcreteVisitor2()
    client_code(components, visitor2)`,
    java: `import java.util.ArrayList;
import java.util.List;

interface Visitor {
    void visitConcreteComponentA(ConcreteComponentA element);
    void visitConcreteComponentB(ConcreteComponentB element);
}

interface Component {
    void accept(Visitor visitor);
}

class ConcreteComponentA implements Component {
    @Override
    public void accept(Visitor visitor) {
        visitor.visitConcreteComponentA(this);
    }
    public String exclusiveMethodOfConcreteComponentA() {
        return "A";
    }
}

class ConcreteComponentB implements Component {
    @Override
    public void accept(Visitor visitor) {
        visitor.visitConcreteComponentB(this);
    }
    public String specialMethodOfConcreteComponentB() {
        return "B";
    }
}

class ConcreteVisitor1 implements Visitor {
    @Override
    public void visitConcreteComponentA(ConcreteComponentA element) {
        System.out.println(element.exclusiveMethodOfConcreteComponentA() + " + ConcreteVisitor1");
    }
    @Override
    public void visitConcreteComponentB(ConcreteComponentB element) {
        System.out.println(element.specialMethodOfConcreteComponentB() + " + ConcreteVisitor1");
    }
}

class ConcreteVisitor2 implements Visitor {
    @Override
    public void visitConcreteComponentA(ConcreteComponentA element) {
        System.out.println(element.exclusiveMethodOfConcreteComponentA() + " + ConcreteVisitor2");
    }
    @Override
    public void visitConcreteComponentB(ConcreteComponentB element) {
        System.out.println(element.specialMethodOfConcreteComponentB() + " + ConcreteVisitor2");
    }
}

public class Main {
    public static void clientCode(List<Component> components, Visitor visitor) {
        for (Component component : components) {
            component.accept(visitor);
        }
    }

    public static void main(String[] args) {
        List<Component> components = new ArrayList<>();
        components.add(new ConcreteComponentA());
        components.add(new ConcreteComponentB());

        System.out.println("The client code works with all visitors via the base Visitor interface:");
        Visitor visitor1 = new ConcreteVisitor1();
        clientCode(components, visitor1);

        System.out.println("\\nIt allows the same client code to work with different types of visitors:");
        Visitor visitor2 = new ConcreteVisitor2();
        clientCode(components, visitor2);
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <vector>

class ConcreteComponentA;
class ConcreteComponentB;

class Visitor {
public:
    virtual void visitConcreteComponentA(const ConcreteComponentA* element) const = 0;
    virtual void visitConcreteComponentB(const ConcreteComponentB* element) const = 0;
};

class Component {
public:
    virtual ~Component() {}
    virtual void accept(Visitor* visitor) const = 0;
};

class ConcreteComponentA : public Component {
public:
    void accept(Visitor* visitor) const override {
        visitor->visitConcreteComponentA(this);
    }
    std::string exclusiveMethodOfConcreteComponentA() const {
        return "A";
    }
};

class ConcreteComponentB : public Component {
public:
    void accept(Visitor* visitor) const override {
        visitor->visitConcreteComponentB(this);
    }
    std::string specialMethodOfConcreteComponentB() const {
        return "B";
    }
};

class ConcreteVisitor1 : public Visitor {
public:
    void visitConcreteComponentA(const ConcreteComponentA* element) const override {
        std::cout << element->exclusiveMethodOfConcreteComponentA() << " + ConcreteVisitor1\\n";
    }
    void visitConcreteComponentB(const ConcreteComponentB* element) const override {
        std::cout << element->specialMethodOfConcreteComponentB() << " + ConcreteVisitor1\\n";
    }
};

class ConcreteVisitor2 : public Visitor {
public:
    void visitConcreteComponentA(const ConcreteComponentA* element) const override {
        std::cout << element->exclusiveMethodOfConcreteComponentA() << " + ConcreteVisitor2\\n";
    }
    void visitConcreteComponentB(const ConcreteComponentB* element) const override {
        std::cout << element->specialMethodOfConcreteComponentB() << " + ConcreteVisitor2\\n";
    }
};

void clientCode(const std::vector<Component*>& components, Visitor* visitor) {
    for (const Component* comp : components) {
        comp->accept(visitor);
    }
}

int main() {
    std::vector<Component*> components = {new ConcreteComponentA, new ConcreteComponentB};

    std::cout << "The client code works with all visitors via the base Visitor interface:\\n";
    ConcreteVisitor1* visitor1 = new ConcreteVisitor1;
    clientCode(components, visitor1);

    std::cout << "\\nIt allows the same client code to work with different types of visitors:\\n";
    ConcreteVisitor2* visitor2 = new ConcreteVisitor2;
    clientCode(components, visitor2);

    for (const Component* comp : components) delete comp;
    delete visitor1; delete visitor2;
    return 0;
}`,
    go: `package main

import "fmt"

type Visitor interface {
	VisitConcreteComponentA(e *ConcreteComponentA)
	VisitConcreteComponentB(e *ConcreteComponentB)
}

type Component interface {
	Accept(v Visitor)
}

type ConcreteComponentA struct{}

func (c *ConcreteComponentA) Accept(v Visitor) {
	v.VisitConcreteComponentA(c)
}

func (c *ConcreteComponentA) ExclusiveMethodOfConcreteComponentA() string {
	return "A"
}

type ConcreteComponentB struct{}

func (c *ConcreteComponentB) Accept(v Visitor) {
	v.VisitConcreteComponentB(c)
}

func (c *ConcreteComponentB) SpecialMethodOfConcreteComponentB() string {
	return "B"
}

type ConcreteVisitor1 struct{}

func (v *ConcreteVisitor1) VisitConcreteComponentA(e *ConcreteComponentA) {
	fmt.Printf("%s + ConcreteVisitor1\\n", e.ExclusiveMethodOfConcreteComponentA())
}

func (v *ConcreteVisitor1) VisitConcreteComponentB(e *ConcreteComponentB) {
	fmt.Printf("%s + ConcreteVisitor1\\n", e.SpecialMethodOfConcreteComponentB())
}

type ConcreteVisitor2 struct{}

func (v *ConcreteVisitor2) VisitConcreteComponentA(e *ConcreteComponentA) {
	fmt.Printf("%s + ConcreteVisitor2\\n", e.ExclusiveMethodOfConcreteComponentA())
}

func (v *ConcreteVisitor2) VisitConcreteComponentB(e *ConcreteComponentB) {
	fmt.Printf("%s + ConcreteVisitor2\\n", e.SpecialMethodOfConcreteComponentB())
}

func main() {
	components := []Component{&ConcreteComponentA{}, &ConcreteComponentB{}}

	fmt.Println("The client code works with all visitors via the base Visitor interface:")
	visitor1 := &ConcreteVisitor1{}
	for _, c := range components {
		c.Accept(visitor1)
	}

	fmt.Println("\\nIt allows the same client code to work with different types of visitors:")
	visitor2 := &ConcreteVisitor2{}
	for _, c := range components {
		c.Accept(visitor2)
	}
}`,
  },
};
