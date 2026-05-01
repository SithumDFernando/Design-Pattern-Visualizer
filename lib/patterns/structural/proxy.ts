import type { PatternDefinition } from '../types';

export const proxyPattern: PatternDefinition = {
  metadata: {
    id: 'proxy',
    name: 'Proxy',
    type: 'structural',
    difficulty: 2,
    intent: 'Provides a surrogate or placeholder for another object to control access to it.',
    relatedPatterns: ['adapter', 'decorator', 'facade'],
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
        id: 'subject',
        label: 'Subject',
        role: 'interface',
        methods: ['+ request()'],
        x: 280,
        y: 80,
      },
      {
        id: 'real-subject',
        label: 'RealSubject',
        role: 'concrete',
        methods: ['+ request()'],
        x: 200,
        y: 220,
      },
      {
        id: 'proxy',
        label: 'Proxy',
        role: 'concrete',
        fields: ['- realSubject: RealSubject'],
        methods: ['+ request()', '- checkAccess()', '- logAccess()'],
        x: 400,
        y: 220,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'subject', type: 'uses' },
      { id: 'impl1', from: 'real-subject', to: 'subject', type: 'implements' },
      { id: 'impl2', from: 'proxy', to: 'subject', type: 'implements' },
      { id: 'assoc', from: 'proxy', to: 'real-subject', type: 'association', label: 'realSubject' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'proxy', label: 'Proxy', role: 'Surrogate' },
      { id: 'real', label: 'RealSubject', role: 'Subject' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'proxy',
        message: 'request()',
        explanation: 'Client invokes a request on the Proxy, believing it to be the RealSubject.',
        highlightNodes: ['client', 'proxy'],
        codeHighlight: {"typescript":{"startLine":2,"endLine":2},"python":{"startLine":2,"endLine":2},"java":{"startLine":2,"endLine":2},"cpp":{"startLine":7,"endLine":7},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '2',
        from: 'proxy',
        to: 'proxy',
        message: 'checkAccess()',
        explanation: 'Proxy performs access control before delegating the request.',
        highlightNodes: ['proxy'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":2},"python":{"startLine":16,"endLine":18},"java":{"startLine":1,"endLine":2},"cpp":{"startLine":2,"endLine":7},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '3',
        from: 'proxy',
        to: 'real',
        message: 'request()',
        explanation: 'Once checks pass, Proxy delegates the work to the RealSubject.',
        highlightNodes: ['proxy', 'real-subject'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":2},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":2},"cpp":{"startLine":4,"endLine":7},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '4',
        from: 'real',
        to: 'proxy',
        message: 'return result',
        explanation: 'RealSubject completes its processing and returns control to the Proxy.',
        highlightNodes: ['real-subject'],
        codeHighlight: {"typescript":{"startLine":6,"endLine":8},"python":{"startLine":8,"endLine":10},"java":{"startLine":6,"endLine":9},"cpp":{"startLine":1,"endLine":7},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '5',
        from: 'proxy',
        to: 'proxy',
        message: 'logAccess()',
        explanation: 'Proxy performs additional post-processing (like logging).',
        highlightNodes: ['proxy'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":2},"python":{"startLine":20,"endLine":21},"java":{"startLine":1,"endLine":2},"cpp":{"startLine":3,"endLine":7},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '6',
        from: 'proxy',
        to: 'client',
        message: 'return result',
        explanation: 'Proxy finally returns the original result back to the Client.',
        highlightNodes: ['client', 'proxy'],
        codeHighlight: {"typescript":{"startLine":27,"endLine":32},"python":{"startLine":23,"endLine":26},"java":{"startLine":29,"endLine":34},"cpp":{"startLine":31,"endLine":36},"go":{"startLine":28,"endLine":33}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Subject {
  request(): void;
}

class RealSubject implements Subject {
  request(): void {
    console.log("RealSubject: Handling request.");
  }
}

class ProxySubject implements Subject {
  private realSubject: RealSubject;

  constructor(realSubject: RealSubject) {
    this.realSubject = realSubject;
  }

  private checkAccess(): boolean {
    console.log("Proxy: Checking access prior to firing a real request.");
    return true;
  }

  private logAccess(): void {
    console.log("Proxy: Logging the time of request.");
  }

  request(): void {
    if (this.checkAccess()) {
      this.realSubject.request();
      this.logAccess();
    }
  }
}

function clientCode() {
  console.log("Client: Executing the client code with a real subject:");
  const realSubject = new RealSubject();
  realSubject.request();

  console.log("\\nClient: Executing the same client code with a proxy:");
  const proxy = new ProxySubject(realSubject);
  proxy.request();
}
clientCode();`,
    python: `from abc import ABC, abstractmethod

class Subject(ABC):
    @abstractmethod
    def request(self) -> None:
        pass

class RealSubject(Subject):
    def request(self) -> None:
        print("RealSubject: Handling request.")

class ProxySubject(Subject):
    def __init__(self, real_subject: RealSubject):
        self._real_subject = real_subject

    def _check_access(self) -> bool:
        print("Proxy: Checking access prior to firing a real request.")
        return True

    def _log_access(self) -> None:
        print("Proxy: Logging the time of request.")

    def request(self) -> None:
        if self._check_access():
            self._real_subject.request()
            self._log_access()

def client_code():
    print("Client: Executing the client code with a real subject:")
    real_subject = RealSubject()
    real_subject.request()

    print("\\nClient: Executing the same client code with a proxy:")
    proxy = ProxySubject(real_subject)
    proxy.request()

if __name__ == "__main__":
    client_code()`,
    java: `interface Subject {
    void request();
}

class RealSubject implements Subject {
    @Override
    public void request() {
        System.out.println("RealSubject: Handling request.");
    }
}

class ProxySubject implements Subject {
    private RealSubject realSubject;

    public ProxySubject(RealSubject realSubject) {
        this.realSubject = realSubject;
    }

    private boolean checkAccess() {
        System.out.println("Proxy: Checking access prior to firing a real request.");
        return true;
    }

    private void logAccess() {
        System.out.println("Proxy: Logging the time of request.");
    }

    @Override
    public void request() {
        if (checkAccess()) {
            realSubject.request();
            logAccess();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("Client: Executing the client code with a real subject:");
        RealSubject realSubject = new RealSubject();
        realSubject.request();

        System.out.println("\\nClient: Executing the same client code with a proxy:");
        ProxySubject proxy = new ProxySubject(realSubject);
        proxy.request();
    }
}`,
    cpp: `#include <iostream>

class Subject {
public:
    virtual ~Subject() {}
    virtual void request() const = 0;
};

class RealSubject : public Subject {
public:
    void request() const override {
        std::cout << "RealSubject: Handling request.\\n";
    }
};

class ProxySubject : public Subject {
private:
    RealSubject* realSubject;

    bool checkAccess() const {
        std::cout << "Proxy: Checking access prior to firing a real request.\\n";
        return true;
    }

    void logAccess() const {
        std::cout << "Proxy: Logging the time of request.\\n";
    }

public:
    ProxySubject(RealSubject* realSubject) : realSubject(realSubject) {}

    void request() const override {
        if (checkAccess()) {
            realSubject->request();
            logAccess();
        }
    }
};

int main() {
    std::cout << "Client: Executing the client code with a real subject:\\n";
    RealSubject realSubject;
    realSubject.request();

    std::cout << "\\nClient: Executing the same client code with a proxy:\\n";
    ProxySubject proxy(&realSubject);
    proxy.request();

    return 0;
}`,
    go: `package main

import "fmt"

type Subject interface {
	Request()
}

type RealSubject struct{}

func (r *RealSubject) Request() {
	fmt.Println("RealSubject: Handling request.")
}

type ProxySubject struct {
	realSubject *RealSubject
}

func (p *ProxySubject) checkAccess() bool {
	fmt.Println("Proxy: Checking access prior to firing a real request.")
	return true
}

func (p *ProxySubject) logAccess() {
	fmt.Println("Proxy: Logging the time of request.")
}

func (p *ProxySubject) Request() {
	if p.checkAccess() {
		p.realSubject.Request()
		p.logAccess()
	}
}

func main() {
	fmt.Println("Client: Executing the client code with a real subject:")
	realSubject := &RealSubject{}
	realSubject.Request()

	fmt.Println("\\nClient: Executing the same client code with a proxy:")
	proxy := &ProxySubject{realSubject: realSubject}
	proxy.Request()
}`,
  },
};
