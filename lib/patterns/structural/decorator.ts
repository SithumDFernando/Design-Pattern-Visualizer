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
        codeHighlight: { language: 'typescript', startLine: 22, endLine: 25 },
      },
      {
        id: '2',
        from: 'slack',
        to: 'sms',
        message: 'super.send("Alert!")',
        explanation: 'SlackDecorator delegates the core work to the object it wraps (SMSDecorator).',
        highlightNodes: ['slack_decorator', 'sms_decorator'],
        codeHighlight: { language: 'typescript', startLine: 14, endLine: 19 },
      },
      {
        id: '3',
        from: 'sms',
        to: 'email',
        message: 'super.send("Alert!")',
        explanation: 'SMSDecorator delegates to the base component (EmailNotifier).',
        highlightNodes: ['sms_decorator', 'concrete_component'],
        codeHighlight: { language: 'typescript', startLine: 8, endLine: 10 },
      },
      {
        id: '4',
        from: 'email',
        to: 'sms',
        message: 'Emails message',
        explanation: 'Base component performs its core behavior (sending an email) and returns control.',
        highlightNodes: ['concrete_component'],
        codeHighlight: { language: 'typescript', startLine: 8, endLine: 10 },
      },
      {
        id: '5',
        from: 'sms',
        to: 'slack',
        message: 'Sends SMS',
        explanation: 'SMSDecorator performs its added behavior (sending an SMS) and returns control.',
        highlightNodes: ['sms_decorator'],
        codeHighlight: { language: 'typescript', startLine: 14, endLine: 19 },
      },
      {
        id: '6',
        from: 'slack',
        to: 'client',
        message: 'Sends Slack message',
        explanation: 'SlackDecorator performs its added behavior (sending to Slack) and finishes.',
        highlightNodes: ['slack_decorator'],
        codeHighlight: { language: 'typescript', startLine: 22, endLine: 25 },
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
  },
};
