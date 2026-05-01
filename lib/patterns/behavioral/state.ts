import type { PatternDefinition } from '../types';

export const statePattern: PatternDefinition = {
  metadata: {
    id: 'state',
    name: 'State',
    type: 'behavioral',
    difficulty: 1,
    intent: 'Lets an object alter its behavior when its internal state changes. It appears as if the object changed its class.',
    relatedPatterns: ['strategy', 'bridge'],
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
        id: 'context',
        label: 'Context',
        role: 'concrete',
        fields: ['- state: State'],
        methods: ['+ request1()', '+ request2()', '+ transitionTo(s)'],
        x: 280,
        y: 120,
      },
      {
        id: 'state',
        label: 'State',
        role: 'abstract',
        fields: ['# context: Context'],
        methods: ['+ handle1()', '+ handle2()'],
        x: 560,
        y: 120,
      },
      {
        id: 'concrete-state-a',
        label: 'ConcreteStateA',
        role: 'concrete',
        methods: ['+ handle1()', '+ handle2()'],
        x: 440,
        y: 280,
      },
      {
        id: 'concrete-state-b',
        label: 'ConcreteStateB',
        role: 'concrete',
        methods: ['+ handle1()', '+ handle2()'],
        x: 680,
        y: 280,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'context', type: 'uses' },
      { id: 'assoc', from: 'context', to: 'state', type: 'association', label: 'state' },
      { id: 'impl1', from: 'concrete-state-a', to: 'state', type: 'implements' },
      { id: 'impl2', from: 'concrete-state-b', to: 'state', type: 'implements' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'context', label: 'Context', role: 'Wrapper' },
      { id: 'stateA', label: 'ConcreteStateA', role: 'State' },
      { id: 'stateB', label: 'ConcreteStateB', role: 'State' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'context',
        message: 'request1()',
        explanation: 'Client invokes a request on the Context object.',
        highlightNodes: ['client', 'context'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":14,"endLine":16},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":8,"endLine":8},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '2',
        from: 'context',
        to: 'stateA',
        message: 'handle1()',
        explanation: 'Context delegates the request to its current state (StateA).',
        highlightNodes: ['context', 'concrete-state-a'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":12,"endLine":13},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":2,"endLine":2},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '3',
        from: 'stateA',
        to: 'context',
        message: 'transitionTo(StateB)',
        explanation: 'StateA handles the request and determines the context must transition to StateB.',
        highlightNodes: ['concrete-state-a', 'context'],
        codeHighlight: {"typescript":{"startLine":0,"endLine":0},"python":{"startLine":9,"endLine":13},"java":{"startLine":0,"endLine":0},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '4',
        from: 'client',
        to: 'context',
        message: 'request2()',
        explanation: 'Client invokes a different request on the Context later.',
        highlightNodes: ['client', 'context'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":17,"endLine":19},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":8,"endLine":8},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '5',
        from: 'context',
        to: 'stateB',
        message: 'handle2()',
        explanation: 'Context delegates the new request to its NEW current state (StateB).',
        highlightNodes: ['context', 'concrete-state-b'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":15,"endLine":16},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":2,"endLine":2},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '6',
        from: 'stateB',
        to: 'context',
        message: 'transitionTo(StateA)',
        explanation: 'StateB handles the request and transitions the context back to StateA.',
        highlightNodes: ['concrete-state-b', 'context'],
        codeHighlight: {"typescript":{"startLine":0,"endLine":0},"python":{"startLine":38,"endLine":41},"java":{"startLine":0,"endLine":0},"cpp":{"startLine":6,"endLine":6},"go":{"startLine":2,"endLine":2}}
      },
    ],
  },
  codeExamples: {
    typescript: `class Context {
  private state: State;

  constructor(state: State) {
    this.transitionTo(state);
  }

  public transitionTo(state: State): void {
    console.log(\`Context: Transition to \${(state as any).constructor.name}.\`);
    this.state = state;
    this.state.setContext(this);
  }

  public request1(): void {
    this.state.handle1();
  }

  public request2(): void {
    this.state.handle2();
  }
}

abstract class State {
  protected context: Context;

  public setContext(context: Context) {
    this.context = context;
  }

  public abstract handle1(): void;
  public abstract handle2(): void;
}

class ConcreteStateA extends State {
  public handle1(): void {
    console.log('ConcreteStateA handles request1.');
    console.log('ConcreteStateA wants to change the state of the context.');
    this.context.transitionTo(new ConcreteStateB());
  }

  public handle2(): void {
    console.log('ConcreteStateA handles request2.');
  }
}

class ConcreteStateB extends State {
  public handle1(): void {
    console.log('ConcreteStateB handles request1.');
  }

  public handle2(): void {
    console.log('ConcreteStateB handles request2.');
    console.log('ConcreteStateB wants to change the state of the context.');
    this.context.transitionTo(new ConcreteStateA());
  }
}

function clientCode() {
  const context = new Context(new ConcreteStateA());
  context.request1();
  context.request2();
}
clientCode();`,
    python: `from abc import ABC, abstractmethod

class Context:
    _state = None

    def __init__(self, state: 'State') -> None:
        self.transition_to(state)

    def transition_to(self, state: 'State') -> None:
        print(f"Context: Transition to {type(state).__name__}")
        self._state = state
        self._state.context = self

    def request1(self) -> None:
        self._state.handle1()

    def request2(self) -> None:
        self._state.handle2()

class State(ABC):
    @property
    def context(self) -> Context:
        return self._context

    @context.setter
    def context(self, context: Context) -> None:
        self._context = context

    @abstractmethod
    def handle1(self) -> None:
        pass

    @abstractmethod
    def handle2(self) -> None:
        pass

class ConcreteStateA(State):
    def handle1(self) -> None:
        print("ConcreteStateA handles request1.")
        print("ConcreteStateA wants to change the state of the context.")
        self.context.transition_to(ConcreteStateB())

    def handle2(self) -> None:
        print("ConcreteStateA handles request2.")

class ConcreteStateB(State):
    def handle1(self) -> None:
        print("ConcreteStateB handles request1.")

    def handle2(self) -> None:
        print("ConcreteStateB handles request2.")
        print("ConcreteStateB wants to change the state of the context.")
        self.context.transition_to(ConcreteStateA())

def client_code():
    context = Context(ConcreteStateA())
    context.request1()
    context.request2()

if __name__ == "__main__":
    client_code()`,
    java: `class Context {
    private State state;

    public Context(State state) {
        this.transitionTo(state);
    }

    public void transitionTo(State state) {
        System.out.println("Context: Transition to " + state.getClass().getSimpleName() + ".");
        this.state = state;
        this.state.setContext(this);
    }

    public void request1() {
        this.state.handle1();
    }

    public void request2() {
        this.state.handle2();
    }
}

abstract class State {
    protected Context context;

    public void setContext(Context context) {
        this.context = context;
    }

    public abstract void handle1();
    public abstract void handle2();
}

class ConcreteStateA extends State {
    @Override
    public void handle1() {
        System.out.println("ConcreteStateA handles request1.");
        System.out.println("ConcreteStateA wants to change the state of the context.");
        this.context.transitionTo(new ConcreteStateB());
    }

    @Override
    public void handle2() {
        System.out.println("ConcreteStateA handles request2.");
    }
}

class ConcreteStateB extends State {
    @Override
    public void handle1() {
        System.out.println("ConcreteStateB handles request1.");
    }

    @Override
    public void handle2() {
        System.out.println("ConcreteStateB handles request2.");
        System.out.println("ConcreteStateB wants to change the state of the context.");
        this.context.transitionTo(new ConcreteStateA());
    }
}

public class Main {
    public static void main(String[] args) {
        Context context = new Context(new ConcreteStateA());
        context.request1();
        context.request2();
    }
}`,
    cpp: `#include <iostream>

class Context;

class State {
protected:
    Context* context;
public:
    virtual ~State() {}
    void setContext(Context* context) {
        this->context = context;
    }
    virtual void handle1() = 0;
    virtual void handle2() = 0;
};

class Context {
private:
    State* state;
public:
    Context(State* state) : state(nullptr) {
        this->transitionTo(state);
    }
    ~Context() {
        delete state;
    }
    void transitionTo(State* state) {
        std::cout << "Context: Transition to a new state.\\n";
        if (this->state != nullptr) delete this->state;
        this->state = state;
        this->state->setContext(this);
    }
    void request1() {
        this->state->handle1();
    }
    void request2() {
        this->state->handle2();
    }
};

class ConcreteStateB : public State {
public:
    void handle1() override;
    void handle2() override;
};

class ConcreteStateA : public State {
public:
    void handle1() override;
    void handle2() override {
        std::cout << "ConcreteStateA handles request2.\\n";
    }
};

void ConcreteStateA::handle1() {
    std::cout << "ConcreteStateA handles request1.\\n";
    std::cout << "ConcreteStateA wants to change the state of the context.\\n";
    this->context->transitionTo(new ConcreteStateB());
}

void ConcreteStateB::handle1() {
    std::cout << "ConcreteStateB handles request1.\\n";
}

void ConcreteStateB::handle2() {
    std::cout << "ConcreteStateB handles request2.\\n";
    std::cout << "ConcreteStateB wants to change the state of the context.\\n";
    this->context->transitionTo(new ConcreteStateA());
}

int main() {
    Context* context = new Context(new ConcreteStateA());
    context->request1();
    context->request2();
    delete context;
    return 0;
}`,
    go: `package main

import "fmt"

type State interface {
	SetContext(c *Context)
	Handle1()
	Handle2()
}

type Context struct {
	state State
}

func NewContext(s State) *Context {
	c := &Context{}
	c.TransitionTo(s)
	return c
}

func (c *Context) TransitionTo(s State) {
	fmt.Printf("Context: Transition to %T.\\n", s)
	c.state = s
	c.state.SetContext(c)
}

func (c *Context) Request1() {
	c.state.Handle1()
}

func (c *Context) Request2() {
	c.state.Handle2()
}

type ConcreteStateA struct {
	context *Context
}

func (s *ConcreteStateA) SetContext(c *Context) {
	s.context = c
}

func (s *ConcreteStateA) Handle1() {
	fmt.Println("ConcreteStateA handles request1.")
	fmt.Println("ConcreteStateA wants to change the state of the context.")
	s.context.TransitionTo(&ConcreteStateB{})
}

func (s *ConcreteStateA) Handle2() {
	fmt.Println("ConcreteStateA handles request2.")
}

type ConcreteStateB struct {
	context *Context
}

func (s *ConcreteStateB) SetContext(c *Context) {
	s.context = c
}

func (s *ConcreteStateB) Handle1() {
	fmt.Println("ConcreteStateB handles request1.")
}

func (s *ConcreteStateB) Handle2() {
	fmt.Println("ConcreteStateB handles request2.")
	fmt.Println("ConcreteStateB wants to change the state of the context.")
	s.context.TransitionTo(&ConcreteStateA{})
}

func main() {
	context := NewContext(&ConcreteStateA{})
	context.Request1()
	context.Request2()
}`,
  },
};
