import type { PatternDefinition } from '../types';

export const mementoPattern: PatternDefinition = {
  metadata: {
    id: 'memento',
    name: 'Memento',
    type: 'behavioral',
    difficulty: 3,
    intent: 'Lets you save and restore the previous state of an object without revealing the details of its implementation.',
    relatedPatterns: ['command', 'iterator'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'caretaker',
        label: 'Caretaker',
        role: 'client',
        fields: ['- history: Memento[]', '- originator: Originator'],
        methods: ['+ backup()', '+ undo()'],
        x: 40,
        y: 120,
      },
      {
        id: 'originator',
        label: 'Originator',
        role: 'concrete',
        fields: ['- state: string'],
        methods: ['+ save(): Memento', '+ restore(m: Memento)'],
        x: 280,
        y: 120,
      },
      {
        id: 'memento',
        label: 'Memento',
        role: 'interface',
        methods: ['+ getName()', '+ getDate()'],
        x: 520,
        y: 120,
      },
      {
        id: 'concrete-memento',
        label: 'ConcreteMemento',
        role: 'concrete',
        fields: ['- state: string'],
        methods: ['+ getState()', '+ getName()'],
        x: 520,
        y: 260,
      },
    ],
    edges: [
      { id: 'use1', from: 'caretaker', to: 'originator', type: 'uses' },
      { id: 'agg', from: 'caretaker', to: 'memento', type: 'association', label: 'history' },
      { id: 'create', from: 'originator', to: 'concrete-memento', type: 'creates' },
      { id: 'impl', from: 'concrete-memento', to: 'memento', type: 'implements' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'caretaker', label: 'Caretaker', role: 'Main' },
      { id: 'originator', label: 'Originator', role: 'Stateful' },
      { id: 'memento', label: 'ConcreteMemento', role: 'Snapshot' },
    ],
    steps: [
      {
        id: '1',
        from: 'caretaker',
        to: 'caretaker',
        message: 'backup()',
        explanation: 'Caretaker decides to save the current state of the Originator.',
        highlightNodes: ['caretaker'],
        codeHighlight: {"typescript":{"startLine":2,"endLine":3},"python":{"startLine":2,"endLine":2},"java":{"startLine":2,"endLine":3},"cpp":{"startLine":59,"endLine":62},"go":{"startLine":65,"endLine":65}}
      },
      {
        id: '2',
        from: 'caretaker',
        to: 'originator',
        message: 'save()',
        explanation: 'Caretaker calls save() on the Originator without knowing its internal state structure.',
        highlightNodes: ['caretaker', 'originator'],
        codeHighlight: {"typescript":{"startLine":2,"endLine":3},"python":{"startLine":2,"endLine":2},"java":{"startLine":2,"endLine":3},"cpp":{"startLine":41,"endLine":43},"go":{"startLine":4,"endLine":6}}
      },
      {
        id: '3',
        from: 'originator',
        to: 'memento',
        message: 'new ConcreteMemento(state)',
        explanation: 'Originator creates a snapshot of its current internal state.',
        highlightNodes: ['originator', 'concrete-memento'],
        codeHighlight: {"typescript":{"startLine":42,"endLine":44},"python":{"startLine":38,"endLine":39},"java":{"startLine":48,"endLine":50},"cpp":{"startLine":43,"endLine":45},"go":{"startLine":35,"endLine":40}}
      },
      {
        id: '4',
        from: 'caretaker',
        to: 'caretaker',
        message: 'undo()',
        explanation: 'Later, Caretaker decides to rollback the state.',
        highlightNodes: ['caretaker'],
        codeHighlight: {"typescript":{"startLine":3,"endLine":3},"python":{"startLine":74,"endLine":74},"java":{"startLine":3,"endLine":3},"cpp":{"startLine":63,"endLine":70},"go":{"startLine":6,"endLine":6}}
      },
      {
        id: '5',
        from: 'caretaker',
        to: 'originator',
        message: 'restore(memento)',
        explanation: 'Caretaker passes the snapshot back to the Originator.',
        highlightNodes: ['caretaker', 'originator'],
        codeHighlight: {"typescript":{"startLine":2,"endLine":3},"python":{"startLine":2,"endLine":2},"java":{"startLine":2,"endLine":3},"cpp":{"startLine":44,"endLine":47},"go":{"startLine":5,"endLine":6}}
      },
      {
        id: '6',
        from: 'originator',
        to: 'originator',
        message: 'state = memento.getState()',
        explanation: 'Originator extracts the saved state from the snapshot and restores itself.',
        highlightNodes: ['originator', 'concrete-memento'],
        codeHighlight: {"typescript":{"startLine":46,"endLine":49},"python":{"startLine":41,"endLine":43},"java":{"startLine":52,"endLine":55},"cpp":{"startLine":46,"endLine":49},"go":{"startLine":42,"endLine":45}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Memento {
  getName(): string;
  getDate(): string;
}

class ConcreteMemento implements Memento {
  private state: string;
  private date: string;

  constructor(state: string) {
    this.state = state;
    this.date = new Date().toISOString().slice(0, 19).replace('T', ' ');
  }

  public getState(): string {
    return this.state;
  }

  public getName(): string {
    return \`\${this.date} / (\${this.state.substring(0, 9)}...)\`;
  }

  public getDate(): string {
    return this.date;
  }
}

class Originator {
  private state: string;

  constructor(state: string) {
    this.state = state;
    console.log(\`Originator: My initial state is: \${state}\`);
  }

  public doSomething(): void {
    console.log("Originator: I'm doing something important.");
    this.state = Math.random().toString(36).substring(2, 11);
    console.log(\`Originator: and my state has changed to: \${this.state}\`);
  }

  public save(): Memento {
    return new ConcreteMemento(this.state);
  }

  public restore(memento: Memento): void {
    this.state = (memento as ConcreteMemento).getState();
    console.log(\`Originator: My state has changed to: \${this.state}\`);
  }
}

class Caretaker {
  private mementos: Memento[] = [];
  private originator: Originator;

  constructor(originator: Originator) {
    this.originator = originator;
  }

  public backup(): void {
    console.log("\\nCaretaker: Saving Originator's state...");
    this.mementos.push(this.originator.save());
  }

  public undo(): void {
    if (!this.mementos.length) {
      return;
    }
    const memento = this.mementos.pop()!;
    console.log(\`Caretaker: Restoring state to: \${memento.getName()}\`);
    this.originator.restore(memento);
  }
}

function clientCode() {
  const originator = new Originator("Super-duper-super-puper-super.");
  const caretaker = new Caretaker(originator);

  caretaker.backup();
  originator.doSomething();

  caretaker.backup();
  originator.doSomething();

  console.log("\\nClient: Now, let's rollback!");
  caretaker.undo();
}
clientCode();`,
    python: `from abc import ABC, abstractmethod
from datetime import datetime
import string
import random

class Memento(ABC):
    @abstractmethod
    def get_name(self) -> str: pass
    @abstractmethod
    def get_date(self) -> str: pass

class ConcreteMemento(Memento):
    def __init__(self, state: str) -> None:
        self._state = state
        self._date = str(datetime.now())[:19]

    def get_state(self) -> str:
        return self._state

    def get_name(self) -> str:
        return f"{self._date} / ({self._state[0:9]}...)"

    def get_date(self) -> str:
        return self._date

class Originator:
    _state = None

    def __init__(self, state: str) -> None:
        self._state = state
        print(f"Originator: My initial state is: {self._state}")

    def do_something(self) -> None:
        print("Originator: I'm doing something important.")
        self._state = "".join(random.sample(string.ascii_letters, 10))
        print(f"Originator: and my state has changed to: {self._state}")

    def save(self) -> Memento:
        return ConcreteMemento(self._state)

    def restore(self, memento: Memento) -> None:
        self._state = memento.get_state()
        print(f"Originator: My state has changed to: {self._state}")

class Caretaker:
    def __init__(self, originator: Originator) -> None:
        self._mementos = []
        self._originator = originator

    def backup(self) -> None:
        print("\\nCaretaker: Saving Originator's state...")
        self._mementos.append(self._originator.save())

    def undo(self) -> None:
        if not len(self._mementos):
            return
        memento = self._mementos.pop()
        print(f"Caretaker: Restoring state to: {memento.get_name()}")
        try:
            self._originator.restore(memento)
        except Exception:
            self.undo()

def client_code():
    originator = Originator("Super-duper-super-puper-super.")
    caretaker = Caretaker(originator)

    caretaker.backup()
    originator.do_something()

    caretaker.backup()
    originator.do_something()

    print("\\nClient: Now, let's rollback!")
    caretaker.undo()

if __name__ == "__main__":
    client_code()`,
    java: `import java.util.ArrayList;
import java.util.List;

interface Memento {
    String getName();
    String getDate();
}

class ConcreteMemento implements Memento {
    private String state;
    private String date;

    public ConcreteMemento(String state) {
        this.state = state;
        this.date = java.time.LocalDateTime.now().toString();
    }

    public String getState() {
        return state;
    }

    @Override
    public String getName() {
        return date + " / (" + state.substring(0, Math.min(state.length(), 9)) + "...)";
    }

    @Override
    public String getDate() {
        return date;
    }
}

class Originator {
    private String state;

    public Originator(String state) {
        this.state = state;
        System.out.println("Originator: My initial state is: " + state);
    }

    public void doSomething() {
        System.out.println("Originator: I'm doing something important.");
        this.state = java.util.UUID.randomUUID().toString().substring(0, 10);
        System.out.println("Originator: and my state has changed to: " + state);
    }

    public Memento save() {
        return new ConcreteMemento(state);
    }

    public void restore(Memento memento) {
        this.state = ((ConcreteMemento) memento).getState();
        System.out.println("Originator: My state has changed to: " + state);
    }
}

class Caretaker {
    private List<Memento> mementos = new ArrayList<>();
    private Originator originator;

    public Caretaker(Originator originator) {
        this.originator = originator;
    }

    public void backup() {
        System.out.println("\\nCaretaker: Saving Originator's state...");
        this.mementos.add(this.originator.save());
    }

    public void undo() {
        if (this.mementos.isEmpty()) return;
        Memento memento = this.mementos.remove(this.mementos.size() - 1);
        System.out.println("Caretaker: Restoring state to: " + memento.getName());
        this.originator.restore(memento);
    }
}

public class Main {
    public static void main(String[] args) {
        Originator originator = new Originator("Super-duper-super-puper-super.");
        Caretaker caretaker = new Caretaker(originator);

        caretaker.backup();
        originator.doSomething();

        caretaker.backup();
        originator.doSomething();

        System.out.println("\\nClient: Now, let's rollback!");
        caretaker.undo();
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <vector>
#include <ctime>

class Memento {
public:
    virtual ~Memento() {}
    virtual std::string getName() const = 0;
    virtual std::string getDate() const = 0;
    virtual std::string getState() const = 0;
};

class ConcreteMemento : public Memento {
private:
    std::string state;
    std::string date;
public:
    ConcreteMemento(std::string state) : state(state) {
        std::time_t now = std::time(0);
        this->date = std::ctime(&now);
        this->date.pop_back(); // Remove newline
    }
    std::string getState() const override { return state; }
    std::string getName() const override { return date + " / (" + state.substr(0, 9) + "...)"; }
    std::string getDate() const override { return date; }
};

class Originator {
private:
    std::string state;
public:
    Originator(std::string state) : state(state) {
        std::cout << "Originator: My initial state is: " << state << "\\n";
    }
    void doSomething() {
        std::cout << "Originator: I'm doing something important.\\n";
        this->state = "State-" + std::to_string(rand() % 1000);
        std::cout << "Originator: and my state has changed to: " << state << "\\n";
    }
    Memento* save() {
        return new ConcreteMemento(state);
    }
    void restore(Memento* memento) {
        this->state = memento->getState();
        std::cout << "Originator: My state has changed to: " << state << "\\n";
    }
};

class Caretaker {
private:
    std::vector<Memento*> mementos;
    Originator* originator;
public:
    Caretaker(Originator* originator) : originator(originator) {}
    ~Caretaker() {
        for (auto m : mementos) delete m;
    }
    void backup() {
        std::cout << "\\nCaretaker: Saving Originator's state...\\n";
        mementos.push_back(originator->save());
    }
    void undo() {
        if (mementos.empty()) return;
        Memento* memento = mementos.back();
        mementos.pop_back();
        std::cout << "Caretaker: Restoring state to: " << memento->getName() << "\\n";
        originator->restore(memento);
        delete memento;
    }
};

int main() {
    Originator* originator = new Originator("Super-duper-super-puper-super.");
    Caretaker* caretaker = new Caretaker(originator);

    caretaker->backup();
    originator->doSomething();

    caretaker->backup();
    originator->doSomething();

    std::cout << "\\nClient: Now, let's rollback!\\n";
    caretaker->undo();

    delete originator; delete caretaker;
    return 0;
}`,
    go: `package main

import (
	"fmt"
	"math/rand"
	"time"
)

type Memento interface {
	GetName() string
	GetDate() string
	GetState() string
}

type ConcreteMemento struct {
	state string
	date  string
}

func (c *ConcreteMemento) GetState() string { return c.state }
func (c *ConcreteMemento) GetName() string  { return c.date + " / (" + c.state[0:9] + "...)" }
func (c *ConcreteMemento) GetDate() string  { return c.date }

type Originator struct {
	state string
}

func (o *Originator) DoSomething() {
	fmt.Println("Originator: I'm doing something important.")
	o.state = fmt.Sprintf("State-%d", rand.Intn(1000)+10000)
	fmt.Printf("Originator: and my state has changed to: %s\\n", o.state)
}

func (o *Originator) Save() Memento {
	return &ConcreteMemento{
		state: o.state,
		date:  time.Now().Format("2006-01-02 15:04:05"),
	}
}

func (o *Originator) Restore(m Memento) {
	o.state = m.GetState()
	fmt.Printf("Originator: My state has changed to: %s\\n", o.state)
}

type Caretaker struct {
	mementos   []Memento
	originator *Originator
}

func (c *Caretaker) Backup() {
	fmt.Println("\\nCaretaker: Saving Originator's state...")
	c.mementos = append(c.mementos, c.originator.Save())
}

func (c *Caretaker) Undo() {
	if len(c.mementos) == 0 {
		return
	}
	m := c.mementos[len(c.mementos)-1]
	c.mementos = c.mementos[:len(c.mementos)-1]
	fmt.Printf("Caretaker: Restoring state to: %s\\n", m.GetName())
	c.originator.Restore(m)
}

func main() {
	originator := &Originator{state: "Super-duper-super-puper-super."}
	caretaker := &Caretaker{originator: originator}

	caretaker.Backup()
	originator.DoSomething()

	caretaker.Backup()
	originator.DoSomething()

	fmt.Println("\\nClient: Now, let's rollback!")
	caretaker.Undo()
}`,
  },
};
