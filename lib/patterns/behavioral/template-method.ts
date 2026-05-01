import type { PatternDefinition } from '../types';

export const templateMethodPattern: PatternDefinition = {
  metadata: {
    id: 'template-method',
    name: 'Template Method',
    type: 'behavioral',
    difficulty: 1,
    intent: 'Defines the skeleton of an algorithm in the superclass but lets subclasses override specific steps of the algorithm without changing its structure.',
    relatedPatterns: ['factory', 'strategy'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'abstract',
        label: 'AbstractClass',
        role: 'abstract',
        methods: [
          '+ templateMethod()',
          '+ step1()',
          '+ step2()',
          '+ step3()',
        ],
        x: 280,
        y: 80,
      },
      {
        id: 'concrete1',
        label: 'ConcreteClass1',
        role: 'concrete',
        methods: ['+ step1()', '+ step2()'],
        x: 160,
        y: 260,
      },
      {
        id: 'concrete2',
        label: 'ConcreteClass2',
        role: 'concrete',
        methods: ['+ step1()', '+ step2()', '+ step3()'],
        x: 400,
        y: 260,
      },
    ],
    edges: [
      { id: 'ext1', from: 'concrete1', to: 'abstract', type: 'extends' },
      { id: 'ext2', from: 'concrete2', to: 'abstract', type: 'extends' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'abstract', label: 'AbstractClass', role: 'Template' },
      { id: 'concrete2', label: 'ConcreteClass2', role: 'Implementation' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'abstract',
        message: 'templateMethod()',
        explanation: 'Client invokes the template method on a subclass instance.',
        highlightNodes: ['client', 'abstract'],
        codeHighlight: {"typescript":{"startLine":2,"endLine":10},"python":{"startLine":4,"endLine":12},"java":{"startLine":2,"endLine":10},"cpp":{"startLine":9,"endLine":12},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '2',
        from: 'abstract',
        to: 'abstract',
        message: 'baseOperation1()',
        explanation: 'The template method executes a default step defined in the base class.',
        highlightNodes: ['abstract'],
        codeHighlight: {"typescript":{"startLine":12,"endLine":14},"python":{"startLine":13,"endLine":14},"java":{"startLine":12,"endLine":14},"cpp":{"startLine":15,"endLine":17},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '3',
        from: 'abstract',
        to: 'concrete2',
        message: 'requiredOperations1()',
        explanation: 'The template method calls an abstract step that MUST be implemented by subclasses.',
        highlightNodes: ['abstract', 'concrete2'],
        codeHighlight: {"typescript":{"startLine":24,"endLine":27},"python":{"startLine":23,"endLine":24},"java":{"startLine":24,"endLine":27},"cpp":{"startLine":32,"endLine":34},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '4',
        from: 'concrete2',
        to: 'abstract',
        message: 'return',
        explanation: 'The subclass executes its custom implementation of the required step.',
        highlightNodes: ['concrete2'],
        codeHighlight: {"typescript":{"startLine":42,"endLine":44},"python":{"startLine":39,"endLine":40},"java":{"startLine":48,"endLine":51},"cpp":{"startLine":41,"endLine":43},"go":{"startLine":59,"endLine":61}}
      },
      {
        id: '5',
        from: 'abstract',
        to: 'concrete2',
        message: 'hook1()',
        explanation: 'The template method calls an optional hook with an empty default implementation.',
        highlightNodes: ['abstract', 'concrete2'],
        codeHighlight: {"typescript":{"startLine":27,"endLine":27},"python":{"startLine":28,"endLine":28},"java":{"startLine":27,"endLine":27},"cpp":{"startLine":48,"endLine":50},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '6',
        from: 'concrete2',
        to: 'abstract',
        message: 'return',
        explanation: 'ConcreteClass2 overrode the hook, so its custom implementation runs.',
        highlightNodes: ['concrete2'],
        codeHighlight: {"typescript":{"startLine":50,"endLine":52},"python":{"startLine":45,"endLine":46},"java":{"startLine":2,"endLine":10},"cpp":{"startLine":47,"endLine":49},"go":{"startLine":67,"endLine":69}}
      },
    ],
  },
  codeExamples: {
    typescript: `abstract class AbstractClass {
  public templateMethod(): void {
    this.baseOperation1();
    this.requiredOperations1();
    this.baseOperation2();
    this.hook1();
    this.requiredOperation2();
    this.baseOperation3();
    this.hook2();
  }

  protected baseOperation1(): void {
    console.log('AbstractClass says: I am doing the bulk of the work');
  }

  protected baseOperation2(): void {
    console.log('AbstractClass says: But I let subclasses override some operations');
  }

  protected baseOperation3(): void {
    console.log('AbstractClass says: But I am doing the bulk of the work anyway');
  }

  protected abstract requiredOperations1(): void;
  protected abstract requiredOperation2(): void;

  protected hook1(): void { }
  protected hook2(): void { }
}

class ConcreteClass1 extends AbstractClass {
  protected requiredOperations1(): void {
    console.log('ConcreteClass1 says: Implemented Operation1');
  }

  protected requiredOperation2(): void {
    console.log('ConcreteClass1 says: Implemented Operation2');
  }
}

class ConcreteClass2 extends AbstractClass {
  protected requiredOperations1(): void {
    console.log('ConcreteClass2 says: Implemented Operation1');
  }

  protected requiredOperation2(): void {
    console.log('ConcreteClass2 says: Implemented Operation2');
  }

  protected hook1(): void {
    console.log('ConcreteClass2 says: Overridden Hook1');
  }
}

function clientCode(abstractClass: AbstractClass) {
  abstractClass.templateMethod();
}

console.log('Same client code can work with different subclasses:');
clientCode(new ConcreteClass1());
console.log('\\nSame client code can work with different subclasses:');
clientCode(new ConcreteClass2());`,
    python: `from abc import ABC, abstractmethod

class AbstractClass(ABC):
    def template_method(self) -> None:
        self.base_operation1()
        self.required_operations1()
        self.base_operation2()
        self.hook1()
        self.required_operation2()
        self.base_operation3()
        self.hook2()

    def base_operation1(self) -> None:
        print("AbstractClass says: I am doing the bulk of the work")

    def base_operation2(self) -> None:
        print("AbstractClass says: But I let subclasses override some operations")

    def base_operation3(self) -> None:
        print("AbstractClass says: But I am doing the bulk of the work anyway")

    @abstractmethod
    def required_operations1(self) -> None: pass

    @abstractmethod
    def required_operation2(self) -> None: pass

    def hook1(self) -> None: pass
    def hook2(self) -> None: pass

class ConcreteClass1(AbstractClass):
    def required_operations1(self) -> None:
        print("ConcreteClass1 says: Implemented Operation1")

    def required_operation2(self) -> None:
        print("ConcreteClass1 says: Implemented Operation2")

class ConcreteClass2(AbstractClass):
    def required_operations1(self) -> None:
        print("ConcreteClass2 says: Implemented Operation1")

    def required_operation2(self) -> None:
        print("ConcreteClass2 says: Implemented Operation2")

    def hook1(self) -> None:
        print("ConcreteClass2 says: Overridden Hook1")

def client_code(abstract_class: AbstractClass) -> None:
    abstract_class.template_method()

if __name__ == "__main__":
    print("Same client code can work with different subclasses:")
    client_code(ConcreteClass1())
    print("\\nSame client code can work with different subclasses:")
    client_code(ConcreteClass2())`,
    java: `abstract class AbstractClass {
    public final void templateMethod() {
        this.baseOperation1();
        this.requiredOperations1();
        this.baseOperation2();
        this.hook1();
        this.requiredOperation2();
        this.baseOperation3();
        this.hook2();
    }

    protected void baseOperation1() {
        System.out.println("AbstractClass says: I am doing the bulk of the work");
    }

    protected void baseOperation2() {
        System.out.println("AbstractClass says: But I let subclasses override some operations");
    }

    protected void baseOperation3() {
        System.out.println("AbstractClass says: But I am doing the bulk of the work anyway");
    }

    protected abstract void requiredOperations1();
    protected abstract void requiredOperation2();

    protected void hook1() { }
    protected void hook2() { }
}

class ConcreteClass1 extends AbstractClass {
    @Override
    protected void requiredOperations1() {
        System.out.println("ConcreteClass1 says: Implemented Operation1");
    }

    @Override
    protected void requiredOperation2() {
        System.out.println("ConcreteClass1 says: Implemented Operation2");
    }
}

class ConcreteClass2 extends AbstractClass {
    @Override
    protected void requiredOperations1() {
        System.out.println("ConcreteClass2 says: Implemented Operation1");
    }

    @Override
    protected void requiredOperation2() {
        System.out.println("ConcreteClass2 says: Implemented Operation2");
    }

    @Override
    protected void hook1() {
        System.out.println("ConcreteClass2 says: Overridden Hook1");
    }
}

public class Main {
    public static void clientCode(AbstractClass abstractClass) {
        abstractClass.templateMethod();
    }

    public static void main(String[] args) {
        System.out.println("Same client code can work with different subclasses:");
        clientCode(new ConcreteClass1());
        System.out.println("\\nSame client code can work with different subclasses:");
        clientCode(new ConcreteClass2());
    }
}`,
    cpp: `#include <iostream>

class AbstractClass {
public:
    void templateMethod() const {
        this->baseOperation1();
        this->requiredOperations1();
        this->baseOperation2();
        this->hook1();
        this->requiredOperation2();
        this->baseOperation3();
        this->hook2();
    }
protected:
    void baseOperation1() const {
        std::cout << "AbstractClass says: I am doing the bulk of the work\\n";
    }
    void baseOperation2() const {
        std::cout << "AbstractClass says: But I let subclasses override some operations\\n";
    }
    void baseOperation3() const {
        std::cout << "AbstractClass says: But I am doing the bulk of the work anyway\\n";
    }
    virtual void requiredOperations1() const = 0;
    virtual void requiredOperation2() const = 0;
    virtual void hook1() const {}
    virtual void hook2() const {}
};

class ConcreteClass1 : public AbstractClass {
protected:
    void requiredOperations1() const override {
        std::cout << "ConcreteClass1 says: Implemented Operation1\\n";
    }
    void requiredOperation2() const override {
        std::cout << "ConcreteClass1 says: Implemented Operation2\\n";
    }
};

class ConcreteClass2 : public AbstractClass {
protected:
    void requiredOperations1() const override {
        std::cout << "ConcreteClass2 says: Implemented Operation1\\n";
    }
    void requiredOperation2() const override {
        std::cout << "ConcreteClass2 says: Implemented Operation2\\n";
    }
    void hook1() const override {
        std::cout << "ConcreteClass2 says: Overridden Hook1\\n";
    }
};

void clientCode(AbstractClass* abstractClass) {
    abstractClass->templateMethod();
}

int main() {
    std::cout << "Same client code can work with different subclasses:\\n";
    ConcreteClass1* concreteClass1 = new ConcreteClass1();
    clientCode(concreteClass1);
    std::cout << "\\nSame client code can work with different subclasses:\\n";
    ConcreteClass2* concreteClass2 = new ConcreteClass2();
    clientCode(concreteClass2);

    delete concreteClass1; delete concreteClass2;
    return 0;
}`,
    go: `package main

import "fmt"

type IAbstractClass interface {
	RequiredOperations1()
	RequiredOperation2()
	Hook1()
	Hook2()
}

type AbstractClass struct {
	i IAbstractClass
}

func (a *AbstractClass) TemplateMethod() {
	a.BaseOperation1()
	a.i.RequiredOperations1()
	a.BaseOperation2()
	a.i.Hook1()
	a.i.RequiredOperation2()
	a.BaseOperation3()
	a.i.Hook2()
}

func (a *AbstractClass) BaseOperation1() {
	fmt.Println("AbstractClass says: I am doing the bulk of the work")
}

func (a *AbstractClass) BaseOperation2() {
	fmt.Println("AbstractClass says: But I let subclasses override some operations")
}

func (a *AbstractClass) BaseOperation3() {
	fmt.Println("AbstractClass says: But I am doing the bulk of the work anyway")
}

func (a *AbstractClass) Hook1() {}
func (a *AbstractClass) Hook2() {}

type ConcreteClass1 struct {
	AbstractClass
}

func NewConcreteClass1() *ConcreteClass1 {
	c := &ConcreteClass1{}
	c.i = c
	return c
}

func (c *ConcreteClass1) RequiredOperations1() {
	fmt.Println("ConcreteClass1 says: Implemented Operation1")
}

func (c *ConcreteClass1) RequiredOperation2() {
	fmt.Println("ConcreteClass1 says: Implemented Operation2")
}

type ConcreteClass2 struct {
	AbstractClass
}

func NewConcreteClass2() *ConcreteClass2 {
	c := &ConcreteClass2{}
	c.i = c
	return c
}

func (c *ConcreteClass2) RequiredOperations1() {
	fmt.Println("ConcreteClass2 says: Implemented Operation1")
}

func (c *ConcreteClass2) RequiredOperation2() {
	fmt.Println("ConcreteClass2 says: Implemented Operation2")
}

func (c *ConcreteClass2) Hook1() {
	fmt.Println("ConcreteClass2 says: Overridden Hook1")
}

func clientCode(c IAbstractClass, a *AbstractClass) {
	a.TemplateMethod()
}

func main() {
	fmt.Println("Same client code can work with different subclasses:")
	c1 := NewConcreteClass1()
	clientCode(c1, &c1.AbstractClass)

	fmt.Println("\\nSame client code can work with different subclasses:")
	c2 := NewConcreteClass2()
	clientCode(c2, &c2.AbstractClass)
}`,
  },
};
