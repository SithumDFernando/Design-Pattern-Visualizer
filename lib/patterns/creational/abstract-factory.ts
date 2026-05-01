import type { PatternDefinition } from '../types';

export const abstractFactoryPattern: PatternDefinition = {
  metadata: {
    id: 'abstract-factory',
    name: 'Abstract Factory',
    type: 'creational',
    difficulty: 3,
    intent: 'Provide an interface for creating families of related or dependent objects without specifying their concrete classes.',
    relatedPatterns: ['factory', 'builder', 'singleton'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'factory_interface',
        label: 'GUIFactory',
        role: 'interface',
        methods: ['+ createButton(): Button', '+ createCheckbox(): Checkbox'],
        x: 40,
        y: 40,
        width: 220,
      },
      {
        id: 'win_factory',
        label: 'WinFactory',
        role: 'concrete',
        methods: ['+ createButton()', '+ createCheckbox()'],
        x: 40,
        y: 200,
        width: 220,
      },
      {
        id: 'mac_factory',
        label: 'MacFactory',
        role: 'concrete',
        methods: ['+ createButton()', '+ createCheckbox()'],
        x: 40,
        y: 340,
        width: 220,
      },
      {
        id: 'button_interface',
        label: 'Button',
        role: 'interface',
        methods: ['+ paint()'],
        x: 320,
        y: 40,
      },
      {
        id: 'win_button',
        label: 'WinButton',
        role: 'concrete',
        methods: ['+ paint()'],
        x: 320,
        y: 200,
      },
      {
        id: 'mac_button',
        label: 'MacButton',
        role: 'concrete',
        methods: ['+ paint()'],
        x: 320,
        y: 340,
      },
      {
        id: 'checkbox_interface',
        label: 'Checkbox',
        role: 'interface',
        methods: ['+ paint()'],
        x: 520,
        y: 40,
      },
      {
        id: 'win_checkbox',
        label: 'WinCheckbox',
        role: 'concrete',
        methods: ['+ paint()'],
        x: 520,
        y: 200,
      },
      {
        id: 'mac_checkbox',
        label: 'MacCheckbox',
        role: 'concrete',
        methods: ['+ paint()'],
        x: 520,
        y: 340,
      },
    ],
    edges: [
      { id: 'e1', from: 'win_factory', to: 'factory_interface', type: 'implements' },
      { id: 'e2', from: 'mac_factory', to: 'factory_interface', type: 'implements' },
      { id: 'e3', from: 'win_button', to: 'button_interface', type: 'implements' },
      { id: 'e4', from: 'mac_button', to: 'button_interface', type: 'implements' },
      { id: 'e5', from: 'win_checkbox', to: 'checkbox_interface', type: 'implements' },
      { id: 'e6', from: 'mac_checkbox', to: 'checkbox_interface', type: 'implements' },
      { id: 'c1', from: 'win_factory', to: 'win_button', type: 'creates' },
      { id: 'c2', from: 'win_factory', to: 'win_checkbox', type: 'creates' },
      { id: 'c3', from: 'mac_factory', to: 'mac_button', type: 'creates' },
      { id: 'c4', from: 'mac_factory', to: 'mac_checkbox', type: 'creates' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client / App', role: 'Client' },
      { id: 'factory', label: 'WinFactory', role: 'Concrete Factory' },
      { id: 'btn', label: 'WinButton', role: 'Concrete Product A' },
      { id: 'chk', label: 'WinCheckbox', role: 'Concrete Product B' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'factory',
        message: 'createButton()',
        explanation: 'The client requests a Button from the currently configured factory.',
        highlightNodes: ['win_factory'],
        codeHighlight: { language: 'typescript', startLine: 54, endLine: 56 },
      },
      {
        id: '2',
        from: 'factory',
        to: 'btn',
        message: 'new WinButton()',
        explanation: 'The factory instantiates the Windows-specific button variant.',
        highlightNodes: ['win_factory', 'win_button'],
        codeHighlight: { language: 'typescript', startLine: 15, endLine: 18 },
      },
      {
        id: '3',
        from: 'factory',
        to: 'client',
        message: 'return Button',
        explanation: 'The factory returns it to the client as a generic Button interface.',
        highlightNodes: ['win_button'],
        codeHighlight: { language: 'typescript', startLine: 54, endLine: 56 },
      },
      {
        id: '4',
        from: 'client',
        to: 'factory',
        message: 'createCheckbox()',
        explanation: 'The client requests a Checkbox from the same factory.',
        highlightNodes: ['win_factory'],
        codeHighlight: { language: 'typescript', startLine: 57, endLine: 59 },
      },
      {
        id: '5',
        from: 'factory',
        to: 'chk',
        message: 'new WinCheckbox()',
        explanation: 'The factory instantiates the Windows-specific checkbox variant.',
        highlightNodes: ['win_factory', 'win_checkbox'],
        codeHighlight: { language: 'typescript', startLine: 21, endLine: 24 },
      },
      {
        id: '6',
        from: 'factory',
        to: 'client',
        message: 'return Checkbox',
        explanation: 'The factory returns it to the client as a generic Checkbox interface.',
        highlightNodes: ['win_checkbox'],
        codeHighlight: { language: 'typescript', startLine: 57, endLine: 59 },
      },
      {
        id: '7',
        from: 'client',
        to: 'btn',
        message: 'paint()',
        explanation: 'The client uses the products together, safely guaranteed they match the same OS family.',
        highlightNodes: ['win_button', 'win_checkbox'],
        codeHighlight: { language: 'typescript', startLine: 15, endLine: 18 },
      },
    ],
  },

  codeExamples: {
    typescript: `// ==========================
// Abstract Products
// ==========================
interface Button {
  paint(): void;
}

interface Checkbox {
  paint(): void;
}

// ==========================
// Concrete Products (Windows Family)
// ==========================
class WinButton implements Button {
  public paint(): void {
    console.log("Rendering a button in Windows style.");
  }
}

class WinCheckbox implements Checkbox {
  public paint(): void {
    console.log("Rendering a checkbox in Windows style.");
  }
}

// ==========================
// Concrete Products (macOS Family)
// ==========================
class MacButton implements Button {
  public paint(): void {
    console.log("Rendering a button in macOS style.");
  }
}

class MacCheckbox implements Checkbox {
  public paint(): void {
    console.log("Rendering a checkbox in macOS style.");
  }
}

// ==========================
// Abstract Factory
// ==========================
interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

// ==========================
// Concrete Factories
// ==========================
class WinFactory implements GUIFactory {
  public createButton(): Button {
    return new WinButton();
  }
  public createCheckbox(): Checkbox {
    return new WinCheckbox();
  }
}

class MacFactory implements GUIFactory {
  public createButton(): Button {
    return new MacButton();
  }
  public createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}

// ==========================
// Client Code
// ==========================
// The client code works with factories and products only through abstract types:
// GUIFactory, Button and Checkbox. This lets you pass any factory or product subclass
// to the client code without breaking it.
class Application {
  private factory: GUIFactory;
  private button!: Button;
  private checkbox!: Checkbox;

  constructor(factory: GUIFactory) {
    this.factory = factory;
  }

  public createUI(): void {
    this.button = this.factory.createButton();
    this.checkbox = this.factory.createCheckbox();
  }

  public paint(): void {
    this.button.paint();
    this.checkbox.paint();
  }
}

// How the application is configured at runtime
function configApp() {
  const osType = "mac"; // Simulating reading the current OS
  let factory: GUIFactory;

  if (osType === "windows") {
    factory = new WinFactory();
  } else {
    factory = new MacFactory();
  }

  const app = new Application(factory);
  app.createUI();
  app.paint();
}

console.log("Starting App...");
configApp();
`,
  },
};
