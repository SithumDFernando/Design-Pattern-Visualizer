import type { PatternDefinition } from '../types';

export const mediatorPattern: PatternDefinition = {
  metadata: {
    id: 'mediator',
    name: 'Mediator',
    type: 'behavioral',
    difficulty: 2,
    intent: 'Lets you reduce chaotic dependencies between objects by restricting direct communications and forcing them to collaborate only via a mediator object.',
    relatedPatterns: ['facade', 'observer'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'client',
        label: 'Client',
        role: 'client',
        methods: [],
        x: 40,
        y: 120,
      },
      {
        id: 'mediator',
        label: 'Mediator',
        role: 'interface',
        methods: ['+ notify(sender, event)'],
        x: 280,
        y: 80,
      },
      {
        id: 'concrete-mediator',
        label: 'ConcreteMediator',
        role: 'concrete',
        fields: ['- component1', '- component2'],
        methods: ['+ notify(sender, event)'],
        x: 280,
        y: 220,
      },
      {
        id: 'comp1',
        label: 'Component1',
        role: 'concrete',
        fields: ['- mediator'],
        methods: ['+ doA()', '+ doB()'],
        x: 120,
        y: 220,
      },
      {
        id: 'comp2',
        label: 'Component2',
        role: 'concrete',
        fields: ['- mediator'],
        methods: ['+ doC()', '+ doD()'],
        x: 440,
        y: 220,
      },
    ],
    edges: [
      { id: 'impl1', from: 'concrete-mediator', to: 'mediator', type: 'implements' },
      { id: 'assoc1', from: 'comp1', to: 'mediator', type: 'association', label: 'mediator' },
      { id: 'assoc2', from: 'comp2', to: 'mediator', type: 'association', label: 'mediator' },
      { id: 'dep1', from: 'concrete-mediator', to: 'comp1', type: 'uses' },
      { id: 'dep2', from: 'concrete-mediator', to: 'comp2', type: 'uses' },
      { id: 'c-use', from: 'client', to: 'comp1', type: 'uses' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'c1', label: 'Component1', role: 'Component' },
      { id: 'med', label: 'ConcreteMediator', role: 'Mediator' },
      { id: 'c2', label: 'Component2', role: 'Component' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'c1',
        message: 'doA()',
        explanation: 'Client invokes an action on Component1.',
        highlightNodes: ['client', 'comp1'],
        codeHighlight: {"typescript":{"startLine":37,"endLine":40},"python":{"startLine":21,"endLine":24},"java":{"startLine":13,"endLine":16},"cpp":{"startLine":23,"endLine":26},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '2',
        from: 'c1',
        to: 'c1',
        message: 'execute logic',
        explanation: 'Component1 performs its core business logic for doA().',
        highlightNodes: ['comp1'],
        codeHighlight: {"typescript":{"startLine":37,"endLine":40},"python":{"startLine":21,"endLine":24},"java":{"startLine":13,"endLine":16},"cpp":{"startLine":23,"endLine":26},"go":{"startLine":20,"endLine":23}}
      },
      {
        id: '3',
        from: 'c1',
        to: 'med',
        message: 'notify(this, "A")',
        explanation: 'Component1 informs the Mediator that event "A" has occurred.',
        highlightNodes: ['comp1', 'concrete-mediator'],
        codeHighlight: {"typescript":{"startLine":16,"endLine":26},"python":{"startLine":21,"endLine":24},"java":{"startLine":46,"endLine":56},"cpp":{"startLine":54,"endLine":64},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '4',
        from: 'med',
        to: 'med',
        message: 'analyze event',
        explanation: 'Mediator receives the notification and decides which other components should react.',
        highlightNodes: ['concrete-mediator'],
        codeHighlight: {"typescript":{"startLine":17,"endLine":20},"python":{"startLine":45,"endLine":47},"java":{"startLine":38,"endLine":41},"cpp":{"startLine":50,"endLine":53},"go":{"startLine":51,"endLine":54}}
      },
      {
        id: '5',
        from: 'med',
        to: 'c2',
        message: 'doC()',
        explanation: 'Mediator directs Component2 to execute doC() in response to event "A".',
        highlightNodes: ['concrete-mediator', 'comp2'],
        codeHighlight: {"typescript":{"startLine":49,"endLine":52},"python":{"startLine":45,"endLine":47},"java":{"startLine":24,"endLine":27},"cpp":{"startLine":35,"endLine":38},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '6',
        from: 'c2',
        to: 'c2',
        message: 'execute logic',
        explanation: 'Component2 performs its business logic, oblivious to the fact that Component1 triggered it.',
        highlightNodes: ['comp2'],
        codeHighlight: {"typescript":{"startLine":49,"endLine":52},"python":{"startLine":31,"endLine":34},"java":{"startLine":24,"endLine":27},"cpp":{"startLine":35,"endLine":38},"go":{"startLine":1,"endLine":2}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Mediator {
  notify(sender: object, event: string): void;
}

class ConcreteMediator implements Mediator {
  private component1: Component1;
  private component2: Component2;

  constructor(c1: Component1, c2: Component2) {
    this.component1 = c1;
    this.component1.setMediator(this);
    this.component2 = c2;
    this.component2.setMediator(this);
  }

  public notify(sender: object, event: string): void {
    if (event === 'A') {
      console.log('Mediator reacts on A and triggers following operations:');
      this.component2.doC();
    }
    if (event === 'D') {
      console.log('Mediator reacts on D and triggers following operations:');
      this.component1.doB();
      this.component2.doC();
    }
  }
}

class BaseComponent {
  protected mediator: Mediator | null = null;
  public setMediator(mediator: Mediator): void {
    this.mediator = mediator;
  }
}

class Component1 extends BaseComponent {
  public doA(): void {
    console.log('Component 1 does A.');
    this.mediator?.notify(this, 'A');
  }

  public doB(): void {
    console.log('Component 1 does B.');
    this.mediator?.notify(this, 'B');
  }
}

class Component2 extends BaseComponent {
  public doC(): void {
    console.log('Component 2 does C.');
    this.mediator?.notify(this, 'C');
  }

  public doD(): void {
    console.log('Component 2 does D.');
    this.mediator?.notify(this, 'D');
  }
}

function clientCode() {
  const c1 = new Component1();
  const c2 = new Component2();
  const mediator = new ConcreteMediator(c1, c2);

  console.log('Client triggers operation A.');
  c1.doA();

  console.log('\\nClient triggers operation D.');
  c2.doD();
}
clientCode();`,
    python: `from abc import ABC, abstractmethod

class Mediator(ABC):
    @abstractmethod
    def notify(self, sender: object, event: str) -> None:
        pass

class BaseComponent:
    def __init__(self, mediator: Mediator = None) -> None:
        self._mediator = mediator

    @property
    def mediator(self) -> Mediator:
        return self._mediator

    @mediator.setter
    def mediator(self, mediator: Mediator) -> None:
        self._mediator = mediator

class Component1(BaseComponent):
    def do_a(self) -> None:
        print("Component 1 does A.")
        self.mediator.notify(self, "A")

    def do_b(self) -> None:
        print("Component 1 does B.")
        self.mediator.notify(self, "B")

class Component2(BaseComponent):
    def do_c(self) -> None:
        print("Component 2 does C.")
        self.mediator.notify(self, "C")

    def do_d(self) -> None:
        print("Component 2 does D.")
        self.mediator.notify(self, "D")

class ConcreteMediator(Mediator):
    def __init__(self, component1: Component1, component2: Component2) -> None:
        self._component1 = component1
        self._component1.mediator = self
        self._component2 = component2
        self._component2.mediator = self

    def notify(self, sender: object, event: str) -> None:
        if event == "A":
            print("Mediator reacts on A and triggers following operations:")
            self._component2.do_c()
        elif event == "D":
            print("Mediator reacts on D and triggers following operations:")
            self._component1.do_b()
            self._component2.do_c()

def client_code():
    c1 = Component1()
    c2 = Component2()
    mediator = ConcreteMediator(c1, c2)

    print("Client triggers operation A.")
    c1.do_a()

    print("\\nClient triggers operation D.")
    c2.do_d()

if __name__ == "__main__":
    client_code()`,
    java: `interface Mediator {
    void notify(Object sender, String event);
}

class BaseComponent {
    protected Mediator mediator;
    public void setMediator(Mediator mediator) {
        this.mediator = mediator;
    }
}

class Component1 extends BaseComponent {
    public void doA() {
        System.out.println("Component 1 does A.");
        mediator.notify(this, "A");
    }
    public void doB() {
        System.out.println("Component 1 does B.");
        mediator.notify(this, "B");
    }
}

class Component2 extends BaseComponent {
    public void doC() {
        System.out.println("Component 2 does C.");
        mediator.notify(this, "C");
    }
    public void doD() {
        System.out.println("Component 2 does D.");
        mediator.notify(this, "D");
    }
}

class ConcreteMediator implements Mediator {
    private Component1 component1;
    private Component2 component2;

    public ConcreteMediator(Component1 c1, Component2 c2) {
        this.component1 = c1;
        this.component1.setMediator(this);
        this.component2 = c2;
        this.component2.setMediator(this);
    }

    @Override
    public void notify(Object sender, String event) {
        if (event.equals("A")) {
            System.out.println("Mediator reacts on A and triggers following operations:");
            component2.doC();
        }
        if (event.equals("D")) {
            System.out.println("Mediator reacts on D and triggers following operations:");
            component1.doB();
            component2.doC();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Component1 c1 = new Component1();
        Component2 c2 = new Component2();
        Mediator mediator = new ConcreteMediator(c1, c2);

        System.out.println("Client triggers operation A.");
        c1.doA();

        System.out.println("\\nClient triggers operation D.");
        c2.doD();
    }
}`,
    cpp: `#include <iostream>
#include <string>

class BaseComponent;

class Mediator {
public:
    virtual void notify(BaseComponent* sender, std::string event) const = 0;
};

class BaseComponent {
protected:
    Mediator* mediator;
public:
    BaseComponent(Mediator* mediator = nullptr) : mediator(mediator) {}
    void setMediator(Mediator* mediator) {
        this->mediator = mediator;
    }
};

class Component1 : public BaseComponent {
public:
    void doA() {
        std::cout << "Component 1 does A.\\n";
        mediator->notify(this, "A");
    }
    void doB() {
        std::cout << "Component 1 does B.\\n";
        mediator->notify(this, "B");
    }
};

class Component2 : public BaseComponent {
public:
    void doC() {
        std::cout << "Component 2 does C.\\n";
        mediator->notify(this, "C");
    }
    void doD() {
        std::cout << "Component 2 does D.\\n";
        mediator->notify(this, "D");
    }
};

class ConcreteMediator : public Mediator {
private:
    Component1* component1;
    Component2* component2;
public:
    ConcreteMediator(Component1* c1, Component2* c2) : component1(c1), component2(c2) {
        component1->setMediator(this);
        component2->setMediator(this);
    }
    void notify(BaseComponent* sender, std::string event) const override {
        if (event == "A") {
            std::cout << "Mediator reacts on A and triggers following operations:\\n";
            component2->doC();
        }
        if (event == "D") {
            std::cout << "Mediator reacts on D and triggers following operations:\\n";
            component1->doB();
            component2->doC();
        }
    }
};

int main() {
    Component1* c1 = new Component1();
    Component2* c2 = new Component2();
    ConcreteMediator* mediator = new ConcreteMediator(c1, c2);

    std::cout << "Client triggers operation A.\\n";
    c1->doA();

    std::cout << "\\nClient triggers operation D.\\n";
    c2->doD();

    delete c1; delete c2; delete mediator;
    return 0;
}`,
    go: `package main

import "fmt"

type Mediator interface {
	Notify(sender interface{}, event string)
}

type BaseComponent struct {
	mediator Mediator
}

func (b *BaseComponent) SetMediator(mediator Mediator) {
	b.mediator = mediator
}

type Component1 struct {
	BaseComponent
}

func (c *Component1) DoA() {
	fmt.Println("Component 1 does A.")
	c.mediator.Notify(c, "A")
}

func (c *Component1) DoB() {
	fmt.Println("Component 1 does B.")
	c.mediator.Notify(c, "B")
}

type Component2 struct {
	BaseComponent
}

func (c *Component2) DoC() {
	fmt.Println("Component 2 does C.")
	c.mediator.Notify(c, "C")
}

func (c *Component2) DoD() {
	fmt.Println("Component 2 does D.")
	c.mediator.Notify(c, "D")
}

type ConcreteMediator struct {
	component1 *Component1
	component2 *Component2
}

func NewConcreteMediator(c1 *Component1, c2 *Component2) *ConcreteMediator {
	m := &ConcreteMediator{component1: c1, component2: c2}
	c1.SetMediator(m)
	c2.SetMediator(m)
	return m
}

func (m *ConcreteMediator) Notify(sender interface{}, event string) {
	if event == "A" {
		fmt.Println("Mediator reacts on A and triggers following operations:")
		m.component2.DoC()
	}
	if event == "D" {
		fmt.Println("Mediator reacts on D and triggers following operations:")
		m.component1.DoB()
		m.component2.DoC()
	}
}

func main() {
	c1 := &Component1{}
	c2 := &Component2{}
	NewConcreteMediator(c1, c2)

	fmt.Println("Client triggers operation A.")
	c1.DoA()

	fmt.Println("\\nClient triggers operation D.")
	c2.DoD()
}`,
  },
};
