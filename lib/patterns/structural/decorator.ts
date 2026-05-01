import type { PatternDefinition } from '../types';

export const decoratorPattern: PatternDefinition = {
  metadata: {
    id: 'decorator',
    name: 'Decorator',
    type: 'structural',
    difficulty: 2,
    intent: 'Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.',
    relatedPatterns: ['adapter', 'composite', 'proxy', 'strategy'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'component',
        label: 'Notifier',
        role: 'interface',
        methods: ['+ send(message: string)'],
        x: 280,
        y: 40,
      },
      {
        id: 'concrete_component',
        label: 'EmailNotifier',
        role: 'concrete',
        methods: ['+ send(message: string)'],
        x: 100,
        y: 160,
      },
      {
        id: 'base_decorator',
        label: 'NotifierDecorator',
        role: 'abstract',
        fields: ['- wrappee: Notifier'],
        methods: ['+ send(message: string)'],
        x: 460,
        y: 160,
      },
      {
        id: 'sms_decorator',
        label: 'SMSDecorator',
        role: 'concrete',
        methods: ['+ send(message: string)'],
        x: 300,
        y: 300,
      },
      {
        id: 'slack_decorator',
        label: 'SlackDecorator',
        role: 'concrete',
        methods: ['+ send(message: string)'],
        x: 620,
        y: 300,
      },
    ],
    edges: [
      { id: 'e1', from: 'concrete_component', to: 'component', type: 'implements' },
      { id: 'e2', from: 'base_decorator', to: 'component', type: 'implements' },
      { id: 'e3', from: 'base_decorator', to: 'component', type: 'association', label: 'wraps' },
      { id: 'e4', from: 'sms_decorator', to: 'base_decorator', type: 'extends' },
      { id: 'e5', from: 'slack_decorator', to: 'base_decorator', type: 'extends' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'App', role: 'Client' },
      { id: 'slack', label: 'SlackDecorator', role: 'Outer Decorator' },
      { id: 'sms', label: 'SMSDecorator', role: 'Inner Decorator' },
      { id: 'email', label: 'EmailNotifier', role: 'Base Component' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'slack',
        message: 'send("Alert!")',
        explanation: 'Client sends a message to the outermost wrapper (SlackDecorator).',
        highlightNodes: ['slack_decorator'],
        codeHighlight: {
          typescript: { startLine: 40, endLine: 45 },
          python: { startLine: 23, endLine: 26 },
          java: { startLine: 32, endLine: 39 },
          cpp: { startLine: 39, endLine: 47 },
          go: { startLine: 32, endLine: 41 }
        },
      },
      {
        id: '2',
        from: 'slack',
        to: 'sms',
        message: 'super.send("Alert!")',
        explanation: 'SlackDecorator delegates the core work to the object it wraps (SMSDecorator).',
        highlightNodes: ['slack_decorator', 'sms_decorator'],
        codeHighlight: {
          typescript: { startLine: 31, endLine: 38 },
          python: { startLine: 18, endLine: 21 },
          java: { startLine: 23, endLine: 30 },
          cpp: { startLine: 29, endLine: 37 },
          go: { startLine: 21, endLine: 30 }
        },
      },
      {
        id: '3',
        from: 'sms',
        to: 'email',
        message: 'super.send("Alert!")',
        explanation: 'SMSDecorator delegates to the base component (EmailNotifier).',
        highlightNodes: ['sms_decorator', 'concrete_component'],
        codeHighlight: {
          typescript: { startLine: 17, endLine: 28 },
          python: { startLine: 11, endLine: 16 },
          java: { startLine: 11, endLine: 21 },
          cpp: { startLine: 18, endLine: 27 },
          go: { startLine: 14, endLine: 19 }
        },
      },
      {
        id: '4',
        from: 'email',
        to: 'sms',
        message: 'Emails message',
        explanation: 'Base component performs its core behavior (sending an email) and returns control.',
        highlightNodes: ['concrete_component'],
        codeHighlight: {
          typescript: { startLine: 8, endLine: 12 },
          python: { startLine: 7, endLine: 9 },
          java: { startLine: 5, endLine: 9 },
          cpp: { startLine: 11, endLine: 16 },
          go: { startLine: 9, endLine: 12 }
        },
      },
      {
        id: '5',
        from: 'sms',
        to: 'slack',
        message: 'Sends SMS',
        explanation: 'SMSDecorator performs its added behavior (sending an SMS) and returns control.',
        highlightNodes: ['sms_decorator'],
        codeHighlight: {
          typescript: { startLine: 31, endLine: 38 },
          python: { startLine: 18, endLine: 21 },
          java: { startLine: 23, endLine: 30 },
          cpp: { startLine: 29, endLine: 37 },
          go: { startLine: 21, endLine: 30 }
        },
      },
      {
        id: '6',
        from: 'slack',
        to: 'client',
        message: 'Sends Slack message',
        explanation: 'SlackDecorator performs its added behavior (sending to Slack) and finishes.',
        highlightNodes: ['slack_decorator'],
        codeHighlight: {
          typescript: { startLine: 40, endLine: 45 },
          python: { startLine: 23, endLine: 26 },
          java: { startLine: 32, endLine: 39 },
          cpp: { startLine: 39, endLine: 47 },
          go: { startLine: 32, endLine: 41 }
        },
      },
    ],
  },
  codeExamples: {
    typescript: `// The base Component interface defines operations that can be altered by decorators.
interface Notifier {
  send(message: string): void;
}

// Concrete Components provide default implementations of the operations.
// There might be several variations of these classes.
class EmailNotifier implements Notifier {
  public send(message: string): void {
    console.log(\`Sending Email: \${message}\`);
  }
}

// The Base Decorator class has a field for referencing a wrapped object.
// The field's type should be declared as the component interface so it can contain
// both concrete components and decorators.
class NotifierDecorator implements Notifier {
  protected wrappee: Notifier;

  constructor(notifier: Notifier) {
    this.wrappee = notifier;
  }

  // The base decorator delegates all work to the wrapped component.
  public send(message: string): void {
    this.wrappee.send(message);
  }
}

// Concrete Decorators call the wrapped object and alter its result in some way.
class SMSDecorator extends NotifierDecorator {
  public send(message: string): void {
    // 1. Let the wrapped object do its work first
    super.send(message);
    // 2. Then add this decorator's specific behavior
    console.log(\`Sending SMS: \${message}\`);
  }
}

class SlackDecorator extends NotifierDecorator {
  public send(message: string): void {
    super.send(message);
    console.log(\`Sending Slack Message: \${message}\`);
  }
}

// Client code
function clientCode() {
  console.log("--- Client with basic email notifier ---");
  const simple = new EmailNotifier();
  simple.send("Hello World!");

  console.log("\\n--- Client with SMS + Email notifier ---");
  const withSMS = new SMSDecorator(simple);
  withSMS.send("Important Alert!");

  console.log("\\n--- Client with Slack + SMS + Email notifier ---");
  // Decorators can wrap other decorators, allowing dynamic combinations of behaviors.
  const fullyLoaded = new SlackDecorator(new SMSDecorator(new EmailNotifier()));
  fullyLoaded.send("CRITICAL SYSTEM FAILURE!");
}

clientCode();
`,
    python: `from abc import ABC, abstractmethod

class Notifier(ABC):
    @abstractmethod
    def send(self, message: str) -> None: pass

class EmailNotifier(Notifier):
    def send(self, message: str) -> None:
        print(f"Sending Email: {message}")

class NotifierDecorator(Notifier):
    def __init__(self, wrappee: Notifier):
        self.wrappee = wrappee

    def send(self, message: str) -> None:
        self.wrappee.send(message)

class SMSDecorator(NotifierDecorator):
    def send(self, message: str) -> None:
        super().send(message)
        print(f"Sending SMS: {message}")

class SlackDecorator(NotifierDecorator):
    def send(self, message: str) -> None:
        super().send(message)
        print(f"Sending Slack Message: {message}")

# Client
def client_code():
    simple = EmailNotifier()
    with_sms = SMSDecorator(simple)
    fully_loaded = SlackDecorator(SMSDecorator(EmailNotifier()))
    fully_loaded.send("CRITICAL SYSTEM FAILURE!")

client_code()`,
    java: `interface Notifier {
    void send(String message);
}

class EmailNotifier implements Notifier {
    public void send(String message) {
        System.out.println("Sending Email: " + message);
    }
}

abstract class NotifierDecorator implements Notifier {
    protected Notifier wrappee;

    public NotifierDecorator(Notifier wrappee) {
        this.wrappee = wrappee;
    }

    public void send(String message) {
        wrappee.send(message);
    }
}

class SMSDecorator extends NotifierDecorator {
    public SMSDecorator(Notifier wrappee) { super(wrappee); }

    public void send(String message) {
        super.send(message);
        System.out.println("Sending SMS: " + message);
    }
}

class SlackDecorator extends NotifierDecorator {
    public SlackDecorator(Notifier wrappee) { super(wrappee); }

    public void send(String message) {
        super.send(message);
        System.out.println("Sending Slack Message: " + message);
    }
}

public class Main {
    public static void main(String[] args) {
        Notifier fullyLoaded = new SlackDecorator(new SMSDecorator(new EmailNotifier()));
        fullyLoaded.send("CRITICAL SYSTEM FAILURE!");
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <memory>

class Notifier {
public:
    virtual ~Notifier() = default;
    virtual void send(const std::string& message) const = 0;
};

class EmailNotifier : public Notifier {
public:
    void send(const std::string& message) const override {
        std::cout << "Sending Email: " << message << "\\n";
    }
};

class NotifierDecorator : public Notifier {
protected:
    std::shared_ptr<Notifier> wrappee;
public:
    NotifierDecorator(std::shared_ptr<Notifier> wrappee) : wrappee(wrappee) {}

    void send(const std::string& message) const override {
        wrappee->send(message);
    }
};

class SMSDecorator : public NotifierDecorator {
public:
    SMSDecorator(std::shared_ptr<Notifier> wrappee) : NotifierDecorator(wrappee) {}

    void send(const std::string& message) const override {
        NotifierDecorator::send(message);
        std::cout << "Sending SMS: " << message << "\\n";
    }
};

class SlackDecorator : public NotifierDecorator {
public:
    SlackDecorator(std::shared_ptr<Notifier> wrappee) : NotifierDecorator(wrappee) {}

    void send(const std::string& message) const override {
        NotifierDecorator::send(message);
        std::cout << "Sending Slack Message: " << message << "\\n";
    }
};

int main() {
    auto fullyLoaded = std::make_shared<SlackDecorator>(
        std::make_shared<SMSDecorator>(
            std::make_shared<EmailNotifier>()
        )
    );
    fullyLoaded->send("CRITICAL SYSTEM FAILURE!");
}`,
    go: `package main

import "fmt"

type Notifier interface {
	Send(message string)
}

type EmailNotifier struct{}
func (e *EmailNotifier) Send(message string) {
	fmt.Printf("Sending Email: %s\\n", message)
}

type NotifierDecorator struct {
	wrappee Notifier
}
func (d *NotifierDecorator) Send(message string) {
	d.wrappee.Send(message)
}

type SMSDecorator struct {
	NotifierDecorator
}
func NewSMSDecorator(wrappee Notifier) *SMSDecorator {
	return &SMSDecorator{NotifierDecorator{wrappee}}
}
func (s *SMSDecorator) Send(message string) {
	s.NotifierDecorator.Send(message)
	fmt.Printf("Sending SMS: %s\\n", message)
}

type SlackDecorator struct {
	NotifierDecorator
}
func NewSlackDecorator(wrappee Notifier) *SlackDecorator {
	return &SlackDecorator{NotifierDecorator{wrappee}}
}
func (s *SlackDecorator) Send(message string) {
	s.NotifierDecorator.Send(message)
	fmt.Printf("Sending Slack Message: %s\\n", message)
}

func main() {
	fullyLoaded := NewSlackDecorator(NewSMSDecorator(&EmailNotifier{}))
	fullyLoaded.Send("CRITICAL SYSTEM FAILURE!")
}
`
  },
};
