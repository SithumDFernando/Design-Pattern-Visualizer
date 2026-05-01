import type { PatternDefinition } from '../types';

export const chainOfResponsibilityPattern: PatternDefinition = {
  metadata: {
    id: 'chain-of-responsibility',
    name: 'Chain of Responsibility',
    type: 'behavioral',
    difficulty: 2,
    intent: 'Lets you pass requests along a chain of handlers. Upon receiving a request, each handler decides either to process the request or to pass it to the next handler in the chain.',
    relatedPatterns: ['command', 'mediator', 'observer'],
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
        id: 'handler',
        label: 'Handler',
        role: 'interface',
        methods: ['+ setNext(h: Handler)', '+ handle(req: string)'],
        x: 280,
        y: 80,
      },
      {
        id: 'base-handler',
        label: 'AbstractHandler',
        role: 'abstract',
        fields: ['- next: Handler'],
        methods: ['+ handle(req)'],
        x: 280,
        y: 220,
      },
      {
        id: 'concrete-1',
        label: 'MonkeyHandler',
        role: 'concrete',
        methods: ['+ handle(req)'],
        x: 140,
        y: 360,
      },
      {
        id: 'concrete-2',
        label: 'SquirrelHandler',
        role: 'concrete',
        methods: ['+ handle(req)'],
        x: 420,
        y: 360,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'handler', type: 'uses' },
      { id: 'impl1', from: 'base-handler', to: 'handler', type: 'implements' },
      { id: 'assoc', from: 'base-handler', to: 'handler', type: 'association', label: 'next' },
      { id: 'ext1', from: 'concrete-1', to: 'base-handler', type: 'extends' },
      { id: 'ext2', from: 'concrete-2', to: 'base-handler', type: 'extends' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'monkey', label: 'Monkey', role: 'Handler 1' },
      { id: 'base', label: 'Abstract', role: 'Base' },
      { id: 'squirrel', label: 'Squirrel', role: 'Handler 2' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'client',
        message: 'setNext()',
        explanation: 'Client links the handlers together: Monkey -> Squirrel -> Dog.',
        highlightNodes: ['client', 'base-handler'],
        codeHighlight: {"typescript":{"startLine":4,"endLine":4},"python":{"startLine":4,"endLine":4},"java":{"startLine":4,"endLine":4},"cpp":{"startLine":17,"endLine":20},"go":{"startLine":63,"endLine":64}}
      },
      {
        id: '2',
        from: 'client',
        to: 'monkey',
        message: 'handle("Nut")',
        explanation: 'Client sends a "Nut" request to the first handler in the chain.',
        highlightNodes: ['client', 'concrete-1'],
        codeHighlight: {"typescript":{"startLine":4,"endLine":4},"python":{"startLine":4,"endLine":4},"java":{"startLine":4,"endLine":4},"cpp":{"startLine":22,"endLine":27},"go":{"startLine":4,"endLine":4}}
      },
      {
        id: '3',
        from: 'monkey',
        to: 'base',
        message: 'super.handle()',
        explanation: 'Monkey sees it is not a Banana, so it calls super.handle() to pass it along.',
        highlightNodes: ['concrete-1', 'base-handler'],
        codeHighlight: {"typescript":{"startLine":23,"endLine":28},"python":{"startLine":28,"endLine":31},"java":{"startLine":24,"endLine":29},"cpp":{"startLine":33,"endLine":38},"go":{"startLine":31,"endLine":36}}
      },
      {
        id: '4',
        from: 'base',
        to: 'squirrel',
        message: 'next.handle()',
        explanation: 'The base handler routes the request to the next linked handler.',
        highlightNodes: ['base-handler', 'concrete-2'],
        codeHighlight: {"typescript":{"startLine":14,"endLine":19},"python":{"startLine":22,"endLine":24},"java":{"startLine":14,"endLine":19},"cpp":{"startLine":23,"endLine":28},"go":{"startLine":19,"endLine":24}}
      },
      {
        id: '5',
        from: 'squirrel',
        to: 'monkey',
        message: 'return result',
        explanation: 'Squirrel successfully processes the "Nut" request and returns a result.',
        highlightNodes: ['concrete-2'],
        codeHighlight: {"typescript":{"startLine":32,"endLine":37},"python":{"startLine":35,"endLine":38},"java":{"startLine":33,"endLine":38},"cpp":{"startLine":42,"endLine":47},"go":{"startLine":42,"endLine":47}}
      },
      {
        id: '6',
        from: 'monkey',
        to: 'client',
        message: 'return result',
        explanation: 'The result bubbles back up the chain to the client.',
        highlightNodes: ['client'],
        codeHighlight: {"typescript":{"startLine":59,"endLine":63},"python":{"startLine":53,"endLine":56},"java":{"startLine":63,"endLine":67},"cpp":{"startLine":69,"endLine":73},"go":{"startLine":68,"endLine":72}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Handler {
  setNext(handler: Handler): Handler;
  handle(request: string): string | null;
}

abstract class AbstractHandler implements Handler {
  private nextHandler: Handler | null = null;

  public setNext(handler: Handler): Handler {
    this.nextHandler = handler;
    return handler;
  }

  public handle(request: string): string | null {
    if (this.nextHandler) {
      return this.nextHandler.handle(request);
    }
    return null;
  }
}

class MonkeyHandler extends AbstractHandler {
  public handle(request: string): string | null {
    if (request === 'Banana') {
      return \`Monkey: I'll eat the \${request}.\\n\`;
    }
    return super.handle(request);
  }
}

class SquirrelHandler extends AbstractHandler {
  public handle(request: string): string | null {
    if (request === 'Nut') {
      return \`Squirrel: I'll eat the \${request}.\\n\`;
    }
    return super.handle(request);
  }
}

class DogHandler extends AbstractHandler {
  public handle(request: string): string | null {
    if (request === 'MeatBall') {
      return \`Dog: I'll eat the \${request}.\\n\`;
    }
    return super.handle(request);
  }
}

function clientCode() {
  const monkey = new MonkeyHandler();
  const squirrel = new SquirrelHandler();
  const dog = new DogHandler();

  monkey.setNext(squirrel).setNext(dog);

  console.log("Client: Who wants a Nut?");
  const result = monkey.handle('Nut');
  if (result) {
    console.log(result);
  } else {
    console.log("Nut was left untouched.");
  }
}
clientCode();`,
    python: `from abc import ABC, abstractmethod
from typing import Optional

class Handler(ABC):
    @abstractmethod
    def set_next(self, handler: 'Handler') -> 'Handler':
        pass

    @abstractmethod
    def handle(self, request: str) -> Optional[str]:
        pass

class AbstractHandler(Handler):
    _next_handler: Handler = None

    def set_next(self, handler: Handler) -> Handler:
        self._next_handler = handler
        return handler

    @abstractmethod
    def handle(self, request: str) -> str:
        if self._next_handler:
            return self._next_handler.handle(request)
        return None

class MonkeyHandler(AbstractHandler):
    def handle(self, request: str) -> str:
        if request == "Banana":
            return f"Monkey: I'll eat the {request}.\\n"
        else:
            return super().handle(request)

class SquirrelHandler(AbstractHandler):
    def handle(self, request: str) -> str:
        if request == "Nut":
            return f"Squirrel: I'll eat the {request}.\\n"
        else:
            return super().handle(request)

class DogHandler(AbstractHandler):
    def handle(self, request: str) -> str:
        if request == "MeatBall":
            return f"Dog: I'll eat the {request}.\\n"
        else:
            return super().handle(request)

def client_code():
    monkey = MonkeyHandler()
    squirrel = SquirrelHandler()
    dog = DogHandler()

    monkey.set_next(squirrel).set_next(dog)

    print("Client: Who wants a Nut?")
    result = monkey.handle("Nut")
    if result:
        print(result, end="")
    else:
        print("Nut was left untouched.")

if __name__ == "__main__":
    client_code()`,
    java: `interface Handler {
    Handler setNext(Handler handler);
    String handle(String request);
}

abstract class AbstractHandler implements Handler {
    private Handler nextHandler;

    public Handler setNext(Handler handler) {
        this.nextHandler = handler;
        return handler;
    }

    public String handle(String request) {
        if (this.nextHandler != null) {
            return this.nextHandler.handle(request);
        }
        return null;
    }
}

class MonkeyHandler extends AbstractHandler {
    @Override
    public String handle(String request) {
        if (request.equals("Banana")) {
            return "Monkey: I'll eat the " + request + ".\\n";
        }
        return super.handle(request);
    }
}

class SquirrelHandler extends AbstractHandler {
    @Override
    public String handle(String request) {
        if (request.equals("Nut")) {
            return "Squirrel: I'll eat the " + request + ".\\n";
        }
        return super.handle(request);
    }
}

class DogHandler extends AbstractHandler {
    @Override
    public String handle(String request) {
        if (request.equals("MeatBall")) {
            return "Dog: I'll eat the " + request + ".\\n";
        }
        return super.handle(request);
    }
}

public class Main {
    public static void main(String[] args) {
        MonkeyHandler monkey = new MonkeyHandler();
        SquirrelHandler squirrel = new SquirrelHandler();
        DogHandler dog = new DogHandler();

        monkey.setNext(squirrel).setNext(dog);

        System.out.println("Client: Who wants a Nut?");
        String result = monkey.handle("Nut");
        if (result != null) {
            System.out.print(result);
        } else {
            System.out.println("Nut was left untouched.");
        }
    }
}`,
    cpp: `#include <iostream>
#include <string>

class Handler {
public:
    virtual ~Handler() {}
    virtual Handler* setNext(Handler* handler) = 0;
    virtual std::string handle(std::string request) = 0;
};

class AbstractHandler : public Handler {
private:
    Handler* nextHandler;
public:
    AbstractHandler() : nextHandler(nullptr) {}
    
    Handler* setNext(Handler* handler) override {
        this->nextHandler = handler;
        return handler;
    }

    std::string handle(std::string request) override {
        if (this->nextHandler) {
            return this->nextHandler->handle(request);
        }
        return {};
    }
};

class MonkeyHandler : public AbstractHandler {
public:
    std::string handle(std::string request) override {
        if (request == "Banana") {
            return "Monkey: I'll eat the " + request + ".\\n";
        }
        return AbstractHandler::handle(request);
    }
};

class SquirrelHandler : public AbstractHandler {
public:
    std::string handle(std::string request) override {
        if (request == "Nut") {
            return "Squirrel: I'll eat the " + request + ".\\n";
        }
        return AbstractHandler::handle(request);
    }
};

class DogHandler : public AbstractHandler {
public:
    std::string handle(std::string request) override {
        if (request == "MeatBall") {
            return "Dog: I'll eat the " + request + ".\\n";
        }
        return AbstractHandler::handle(request);
    }
};

int main() {
    MonkeyHandler* monkey = new MonkeyHandler();
    SquirrelHandler* squirrel = new SquirrelHandler();
    DogHandler* dog = new DogHandler();

    monkey->setNext(squirrel)->setNext(dog);

    std::cout << "Client: Who wants a Nut?\\n";
    std::string result = monkey->handle("Nut");
    if (!result.empty()) {
        std::cout << result;
    } else {
        std::cout << "Nut was left untouched.\\n";
    }

    delete monkey; delete squirrel; delete dog;
    return 0;
}`,
    go: `package main

import "fmt"

type Handler interface {
	SetNext(handler Handler) Handler
	Handle(request string) string
}

type BaseHandler struct {
	nextHandler Handler
}

func (b *BaseHandler) SetNext(handler Handler) Handler {
	b.nextHandler = handler
	return handler
}

func (b *BaseHandler) Handle(request string) string {
	if b.nextHandler != nil {
		return b.nextHandler.Handle(request)
	}
	return ""
}

type MonkeyHandler struct {
	BaseHandler
}

func (m *MonkeyHandler) Handle(request string) string {
	if request == "Banana" {
		return "Monkey: I'll eat the " + request + ".\\n"
	}
	return m.BaseHandler.Handle(request)
}

type SquirrelHandler struct {
	BaseHandler
}

func (s *SquirrelHandler) Handle(request string) string {
	if request == "Nut" {
		return "Squirrel: I'll eat the " + request + ".\\n"
	}
	return s.BaseHandler.Handle(request)
}

type DogHandler struct {
	BaseHandler
}

func (d *DogHandler) Handle(request string) string {
	if request == "MeatBall" {
		return "Dog: I'll eat the " + request + ".\\n"
	}
	return d.BaseHandler.Handle(request)
}

func main() {
	monkey := &MonkeyHandler{}
	squirrel := &SquirrelHandler{}
	dog := &DogHandler{}

	monkey.SetNext(squirrel)
	squirrel.SetNext(dog)

	fmt.Println("Client: Who wants a Nut?")
	result := monkey.Handle("Nut")
	if result != "" {
		fmt.Print(result)
	} else {
		fmt.Println("Nut was left untouched.")
	}
}`,
  },
};
