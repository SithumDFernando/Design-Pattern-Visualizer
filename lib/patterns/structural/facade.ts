import type { PatternDefinition } from '../types';

export const facadePattern: PatternDefinition = {
  metadata: {
    id: 'facade',
    name: 'Facade',
    type: 'structural',
    difficulty: 1,
    intent: 'Provides a simplified interface to a library, a framework, or any other complex set of classes.',
    relatedPatterns: ['singleton', 'adapter'],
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
        id: 'facade',
        label: 'Facade',
        role: 'concrete',
        methods: ['+ operation()'],
        x: 240,
        y: 120,
      },
      {
        id: 'subsystem1',
        label: 'Subsystem1',
        role: 'concrete',
        methods: ['+ operation1()', '+ operationN()'],
        x: 440,
        y: 60,
      },
      {
        id: 'subsystem2',
        label: 'Subsystem2',
        role: 'concrete',
        methods: ['+ operation1()', '+ operationZ()'],
        x: 440,
        y: 180,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'facade', type: 'uses' },
      { id: 'dep1', from: 'facade', to: 'subsystem1', type: 'uses' },
      { id: 'dep2', from: 'facade', to: 'subsystem2', type: 'uses' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'facade', label: 'Facade', role: 'Facade' },
      { id: 'subsystem1', label: 'Subsystem1', role: 'Subsystem' },
      { id: 'subsystem2', label: 'Subsystem2', role: 'Subsystem' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'facade',
        message: 'operation()',
        explanation: 'Client invokes the simplified interface provided by the Facade.',
        highlightNodes: ['client', 'facade'],
        codeHighlight: {"typescript":{"startLine":7,"endLine":7},"python":{"startLine":6,"endLine":6},"java":{"startLine":7,"endLine":7},"cpp":{"startLine":7,"endLine":7},"go":{"startLine":7,"endLine":7}}
      },
      {
        id: '2',
        from: 'facade',
        to: 'subsystem1',
        message: 'operation1()',
        explanation: 'Facade delegates part of the request to Subsystem1.',
        highlightNodes: ['facade', 'subsystem1'],
        codeHighlight: {"typescript":{"startLine":6,"endLine":6},"python":{"startLine":5,"endLine":5},"java":{"startLine":6,"endLine":6},"cpp":{"startLine":6,"endLine":6},"go":{"startLine":6,"endLine":6}}
      },
      {
        id: '3',
        from: 'subsystem1',
        to: 'facade',
        message: 'return result',
        explanation: 'Subsystem1 completes its work and returns control to the Facade.',
        highlightNodes: ['subsystem1'],
        codeHighlight: {"typescript":{"startLine":2,"endLine":4},"python":{"startLine":2,"endLine":3},"java":{"startLine":2,"endLine":4},"cpp":{"startLine":6,"endLine":8},"go":{"startLine":7,"endLine":9}}
      },
      {
        id: '4',
        from: 'facade',
        to: 'subsystem2',
        message: 'operationZ()',
        explanation: 'Facade delegates another part of the request to Subsystem2.',
        highlightNodes: ['facade', 'subsystem2'],
        codeHighlight: {"typescript":{"startLine":7,"endLine":7},"python":{"startLine":5,"endLine":5},"java":{"startLine":7,"endLine":7},"cpp":{"startLine":7,"endLine":7},"go":{"startLine":7,"endLine":7}}
      },
      {
        id: '5',
        from: 'subsystem2',
        to: 'facade',
        message: 'return result',
        explanation: 'Subsystem2 completes its work and returns control.',
        highlightNodes: ['subsystem2'],
        codeHighlight: {"typescript":{"startLine":14,"endLine":16},"python":{"startLine":10,"endLine":11},"java":{"startLine":14,"endLine":16},"cpp":{"startLine":19,"endLine":21},"go":{"startLine":18,"endLine":20}}
      },
      {
        id: '6',
        from: 'facade',
        to: 'client',
        message: 'return combined result',
        explanation: 'Facade aggregates the results and returns them to the Client.',
        highlightNodes: ['facade', 'client'],
        codeHighlight: {"typescript":{"startLine":7,"endLine":7},"python":{"startLine":0,"endLine":0},"java":{"startLine":7,"endLine":7},"cpp":{"startLine":7,"endLine":7},"go":{"startLine":7,"endLine":7}}
      },
    ],
  },
  codeExamples: {
    typescript: `class Subsystem1 {
  operation1(): string {
    return "Subsystem1: Ready!\\n";
  }
  operationN(): string {
    return "Subsystem1: Go!\\n";
  }
}

class Subsystem2 {
  operation1(): string {
    return "Subsystem2: Get ready!\\n";
  }
  operationZ(): string {
    return "Subsystem2: Fire!\\n";
  }
}

class Facade {
  protected subsystem1: Subsystem1;
  protected subsystem2: Subsystem2;

  constructor(subsystem1?: Subsystem1, subsystem2?: Subsystem2) {
    this.subsystem1 = subsystem1 || new Subsystem1();
    this.subsystem2 = subsystem2 || new Subsystem2();
  }

  operation(): string {
    let result = "Facade initializes subsystems:\\n";
    result += this.subsystem1.operation1();
    result += this.subsystem2.operation1();
    result += "Facade orders subsystems to perform the action:\\n";
    result += this.subsystem1.operationN();
    result += this.subsystem2.operationZ();
    return result;
  }
}

function clientCode() {
  const subsystem1 = new Subsystem1();
  const subsystem2 = new Subsystem2();
  const facade = new Facade(subsystem1, subsystem2);
  
  const result = facade.operation();
  console.log(result);
}
clientCode();`,
    python: `class Subsystem1:
    def operation1(self) -> str:
        return "Subsystem1: Ready!\\n"
    def operation_n(self) -> str:
        return "Subsystem1: Go!\\n"

class Subsystem2:
    def operation1(self) -> str:
        return "Subsystem2: Get ready!\\n"
    def operation_z(self) -> str:
        return "Subsystem2: Fire!\\n"

class Facade:
    def __init__(self, subsystem1: Subsystem1 = None, subsystem2: Subsystem2 = None) -> None:
        self._subsystem1 = subsystem1 or Subsystem1()
        self._subsystem2 = subsystem2 or Subsystem2()

    def operation(self) -> str:
        results = []
        results.append("Facade initializes subsystems:")
        results.append(self._subsystem1.operation1())
        results.append(self._subsystem2.operation1())
        results.append("Facade orders subsystems to perform the action:")
        results.append(self._subsystem1.operation_n())
        results.append(self._subsystem2.operation_z())
        return "\\n".join(results)

def client_code():
    subsystem1 = Subsystem1()
    subsystem2 = Subsystem2()
    facade = Facade(subsystem1, subsystem2)
    
    print(facade.operation(), end="")

if __name__ == "__main__":
    client_code()`,
    java: `class Subsystem1 {
    public String operation1() {
        return "Subsystem1: Ready!\\n";
    }
    public String operationN() {
        return "Subsystem1: Go!\\n";
    }
}

class Subsystem2 {
    public String operation1() {
        return "Subsystem2: Get ready!\\n";
    }
    public String operationZ() {
        return "Subsystem2: Fire!\\n";
    }
}

class Facade {
    protected Subsystem1 subsystem1;
    protected Subsystem2 subsystem2;

    public Facade(Subsystem1 subsystem1, Subsystem2 subsystem2) {
        this.subsystem1 = subsystem1;
        this.subsystem2 = subsystem2;
    }

    public String operation() {
        String result = "Facade initializes subsystems:\\n";
        result += this.subsystem1.operation1();
        result += this.subsystem2.operation1();
        result += "Facade orders subsystems to perform the action:\\n";
        result += this.subsystem1.operationN();
        result += this.subsystem2.operationZ();
        return result;
    }
}

public class Main {
    public static void main(String[] args) {
        Subsystem1 subsystem1 = new Subsystem1();
        Subsystem2 subsystem2 = new Subsystem2();
        Facade facade = new Facade(subsystem1, subsystem2);
        
        System.out.println(facade.operation());
    }
}`,
    cpp: `#include <iostream>
#include <string>

class Subsystem1 {
public:
    std::string operation1() const {
        return "Subsystem1: Ready!\\n";
    }
    std::string operationN() const {
        return "Subsystem1: Go!\\n";
    }
};

class Subsystem2 {
public:
    std::string operation1() const {
        return "Subsystem2: Get ready!\\n";
    }
    std::string operationZ() const {
        return "Subsystem2: Fire!\\n";
    }
};

class Facade {
protected:
    Subsystem1* subsystem1;
    Subsystem2* subsystem2;

public:
    Facade(Subsystem1* subsystem1 = nullptr, Subsystem2* subsystem2 = nullptr) {
        this->subsystem1 = subsystem1 ? subsystem1 : new Subsystem1();
        this->subsystem2 = subsystem2 ? subsystem2 : new Subsystem2();
    }
    ~Facade() {
        delete subsystem1;
        delete subsystem2;
    }

    std::string operation() {
        std::string result = "Facade initializes subsystems:\\n";
        result += this->subsystem1->operation1();
        result += this->subsystem2->operation1();
        result += "Facade orders subsystems to perform the action:\\n";
        result += this->subsystem1->operationN();
        result += this->subsystem2->operationZ();
        return result;
    }
};

int main() {
    Subsystem1* subsystem1 = new Subsystem1();
    Subsystem2* subsystem2 = new Subsystem2();
    Facade* facade = new Facade(subsystem1, subsystem2);
    
    std::cout << facade->operation();
    
    delete facade;
    return 0;
}`,
    go: `package main

import "fmt"

type Subsystem1 struct{}

func (s *Subsystem1) Operation1() string {
	return "Subsystem1: Ready!\\n"
}
func (s *Subsystem1) OperationN() string {
	return "Subsystem1: Go!\\n"
}

type Subsystem2 struct{}

func (s *Subsystem2) Operation1() string {
	return "Subsystem2: Get ready!\\n"
}
func (s *Subsystem2) OperationZ() string {
	return "Subsystem2: Fire!\\n"
}

type Facade struct {
	subsystem1 *Subsystem1
	subsystem2 *Subsystem2
}

func NewFacade(s1 *Subsystem1, s2 *Subsystem2) *Facade {
	if s1 == nil {
		s1 = &Subsystem1{}
	}
	if s2 == nil {
		s2 = &Subsystem2{}
	}
	return &Facade{subsystem1: s1, subsystem2: s2}
}

func (f *Facade) Operation() string {
	result := "Facade initializes subsystems:\\n"
	result += f.subsystem1.Operation1()
	result += f.subsystem2.Operation1()
	result += "Facade orders subsystems to perform the action:\\n"
	result += f.subsystem1.OperationN()
	result += f.subsystem2.OperationZ()
	return result
}

func main() {
	s1 := &Subsystem1{}
	s2 := &Subsystem2{}
	facade := NewFacade(s1, s2)

	fmt.Print(facade.Operation())
}`,
  },
};
