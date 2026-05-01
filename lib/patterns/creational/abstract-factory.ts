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
        codeHighlight: {
          typescript: { startLine: 54, endLine: 56 },
          python: { startLine: 38, endLine: 39 },
          java: { startLine: 39, endLine: 41 },
          cpp: { startLine: 54, endLine: 56 },
          go: { startLine: 39, endLine: 41 }
        },
      },
      {
        id: '2',
        from: 'factory',
        to: 'btn',
        message: 'new WinButton()',
        explanation: 'The factory instantiates the Windows-specific button variant.',
        highlightNodes: ['win_factory', 'win_button'],
        codeHighlight: {
          typescript: { startLine: 15, endLine: 18 },
          python: { startLine: 13, endLine: 15 },
          java: { startLine: 9, endLine: 13 },
          cpp: { startLine: 17, endLine: 22 },
          go: { startLine: 13, endLine: 16 }
        },
      },
      {
        id: '3',
        from: 'factory',
        to: 'client',
        message: 'return Button',
        explanation: 'The factory returns it to the client as a generic Button interface.',
        highlightNodes: ['win_button'],
        codeHighlight: {
          typescript: { startLine: 54, endLine: 56 },
          python: { startLine: 38, endLine: 39 },
          java: { startLine: 39, endLine: 41 },
          cpp: { startLine: 54, endLine: 56 },
          go: { startLine: 39, endLine: 41 }
        },
      },
      {
        id: '4',
        from: 'client',
        to: 'factory',
        message: 'createCheckbox()',
        explanation: 'The client requests a Checkbox from the same factory.',
        highlightNodes: ['win_factory'],
        codeHighlight: {
          typescript: { startLine: 57, endLine: 59 },
          python: { startLine: 40, endLine: 41 },
          java: { startLine: 42, endLine: 44 },
          cpp: { startLine: 57, endLine: 59 },
          go: { startLine: 42, endLine: 44 }
        },
      },
      {
        id: '5',
        from: 'factory',
        to: 'chk',
        message: 'new WinCheckbox()',
        explanation: 'The factory instantiates the Windows-specific checkbox variant.',
        highlightNodes: ['win_factory', 'win_checkbox'],
        codeHighlight: {
          typescript: { startLine: 21, endLine: 24 },
          python: { startLine: 17, endLine: 19 },
          java: { startLine: 15, endLine: 19 },
          cpp: { startLine: 24, endLine: 29 },
          go: { startLine: 18, endLine: 21 }
        },
      },
      {
        id: '6',
        from: 'factory',
        to: 'client',
        message: 'return Checkbox',
        explanation: 'The factory returns it to the client as a generic Checkbox interface.',
        highlightNodes: ['win_checkbox'],
        codeHighlight: {
          typescript: { startLine: 57, endLine: 59 },
          python: { startLine: 40, endLine: 41 },
          java: { startLine: 42, endLine: 44 },
          cpp: { startLine: 57, endLine: 59 },
          go: { startLine: 42, endLine: 44 }
        },
      },
      {
        id: '7',
        from: 'client',
        to: 'btn',
        message: 'paint()',
        explanation: 'The client uses the products together, safely guaranteed they match the same OS family.',
        highlightNodes: ['win_button', 'win_checkbox'],
        codeHighlight: {
          typescript: { startLine: 15, endLine: 18 },
          python: { startLine: 13, endLine: 15 },
          java: { startLine: 9, endLine: 13 },
          cpp: { startLine: 17, endLine: 22 },
          go: { startLine: 13, endLine: 16 }
        },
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
    python: `from abc import ABC, abstractmethod

# Abstract Products
class Button(ABC):
    @abstractmethod
    def paint(self) -> None: pass

class Checkbox(ABC):
    @abstractmethod
    def paint(self) -> None: pass

# Concrete Products
class WinButton(Button):
    def paint(self) -> None:
        print("Rendering a button in Windows style.")

class WinCheckbox(Checkbox):
    def paint(self) -> None:
        print("Rendering a checkbox in Windows style.")

class MacButton(Button):
    def paint(self) -> None:
        print("Rendering a button in macOS style.")

class MacCheckbox(Checkbox):
    def paint(self) -> None:
        print("Rendering a checkbox in macOS style.")

# Abstract Factory
class GUIFactory(ABC):
    @abstractmethod
    def create_button(self) -> Button: pass
    @abstractmethod
    def create_checkbox(self) -> Checkbox: pass

# Concrete Factories
class WinFactory(GUIFactory):
    def create_button(self) -> Button:
        return WinButton()
    def create_checkbox(self) -> Checkbox:
        return WinCheckbox()

class MacFactory(GUIFactory):
    def create_button(self) -> Button:
        return MacButton()
    def create_checkbox(self) -> Checkbox:
        return MacCheckbox()

# Client Code
class Application:
    def __init__(self, factory: GUIFactory):
        self.factory = factory
        self.button = None
        self.checkbox = None

    def create_ui(self):
        self.button = self.factory.create_button()
        self.checkbox = self.factory.create_checkbox()

    def paint(self):
        self.button.paint()
        self.checkbox.paint()

def config_app():
    os_type = "mac"
    factory = WinFactory() if os_type == "windows" else MacFactory()
    app = Application(factory)
    app.create_ui()
    app.paint()

config_app()`,
    java: `interface Button {
    void paint();
}

interface Checkbox {
    void paint();
}

class WinButton implements Button {
    public void paint() {
        System.out.println("Rendering a button in Windows style.");
    }
}

class WinCheckbox implements Checkbox {
    public void paint() {
        System.out.println("Rendering a checkbox in Windows style.");
    }
}

class MacButton implements Button {
    public void paint() {
        System.out.println("Rendering a button in macOS style.");
    }
}

class MacCheckbox implements Checkbox {
    public void paint() {
        System.out.println("Rendering a checkbox in macOS style.");
    }
}

interface GUIFactory {
    Button createButton();
    Checkbox createCheckbox();
}

class WinFactory implements GUIFactory {
    public Button createButton() {
        return new WinButton();
    }
    public Checkbox createCheckbox() {
        return new WinCheckbox();
    }
}

class MacFactory implements GUIFactory {
    public Button createButton() {
        return new MacButton();
    }
    public Checkbox createCheckbox() {
        return new MacCheckbox();
    }
}

class Application {
    private GUIFactory factory;
    private Button button;
    private Checkbox checkbox;

    public Application(GUIFactory factory) {
        this.factory = factory;
    }

    public void createUI() {
        button = factory.createButton();
        checkbox = factory.createCheckbox();
    }

    public void paint() {
        button.paint();
        checkbox.paint();
    }
}

public class Main {
    public static void main(String[] args) {
        String osType = "mac";
        GUIFactory factory;
        if (osType.equals("windows")) {
            factory = new WinFactory();
        } else {
            factory = new MacFactory();
        }
        
        Application app = new Application(factory);
        app.createUI();
        app.paint();
    }
}`,
    cpp: `#include <iostream>
#include <memory>
#include <string>

class Button {
public:
    virtual ~Button() = default;
    virtual void paint() const = 0;
};

class Checkbox {
public:
    virtual ~Checkbox() = default;
    virtual void paint() const = 0;
};

class WinButton : public Button {
public:
    void paint() const override {
        std::cout << "Rendering a button in Windows style.\\n";
    }
};

class WinCheckbox : public Checkbox {
public:
    void paint() const override {
        std::cout << "Rendering a checkbox in Windows style.\\n";
    }
};

class MacButton : public Button {
public:
    void paint() const override {
        std::cout << "Rendering a button in macOS style.\\n";
    }
};

class MacCheckbox : public Checkbox {
public:
    void paint() const override {
        std::cout << "Rendering a checkbox in macOS style.\\n";
    }
};

class GUIFactory {
public:
    virtual ~GUIFactory() = default;
    virtual std::unique_ptr<Button> createButton() const = 0;
    virtual std::unique_ptr<Checkbox> createCheckbox() const = 0;
};

class WinFactory : public GUIFactory {
public:
    std::unique_ptr<Button> createButton() const override {
        return std::make_unique<WinButton>();
    }
    std::unique_ptr<Checkbox> createCheckbox() const override {
        return std::make_unique<WinCheckbox>();
    }
};

class MacFactory : public GUIFactory {
public:
    std::unique_ptr<Button> createButton() const override {
        return std::make_unique<MacButton>();
    }
    std::unique_ptr<Checkbox> createCheckbox() const override {
        return std::make_unique<MacCheckbox>();
    }
};

class Application {
private:
    std::unique_ptr<Button> button;
    std::unique_ptr<Checkbox> checkbox;
public:
    void createUI(const GUIFactory& factory) {
        button = factory.createButton();
        checkbox = factory.createCheckbox();
    }
    void paint() const {
        if (button && checkbox) {
            button->paint();
            checkbox->paint();
        }
    }
};

int main() {
    std::string osType = "mac";
    std::unique_ptr<GUIFactory> factory;

    if (osType == "windows") {
        factory = std::make_unique<WinFactory>();
    } else {
        factory = std::make_unique<MacFactory>();
    }

    Application app;
    app.createUI(*factory);
    app.paint();
}`,
    go: `package main

import "fmt"

type Button interface {
	Paint()
}

type Checkbox interface {
	Paint()
}

type WinButton struct{}
func (b *WinButton) Paint() {
	fmt.Println("Rendering a button in Windows style.")
}

type WinCheckbox struct{}
func (c *WinCheckbox) Paint() {
	fmt.Println("Rendering a checkbox in Windows style.")
}

type MacButton struct{}
func (b *MacButton) Paint() {
	fmt.Println("Rendering a button in macOS style.")
}

type MacCheckbox struct{}
func (c *MacCheckbox) Paint() {
	fmt.Println("Rendering a checkbox in macOS style.")
}

type GUIFactory interface {
	CreateButton() Button
	CreateCheckbox() Checkbox
}

type WinFactory struct{}
func (f *WinFactory) CreateButton() Button {
	return &WinButton{}
}
func (f *WinFactory) CreateCheckbox() Checkbox {
	return &WinCheckbox{}
}

type MacFactory struct{}
func (f *MacFactory) CreateButton() Button {
	return &MacButton{}
}
func (f *MacFactory) CreateCheckbox() Checkbox {
	return &MacCheckbox{}
}

type Application struct {
	factory  GUIFactory
	button   Button
	checkbox Checkbox
}

func NewApplication(f GUIFactory) *Application {
	return &Application{factory: f}
}

func (a *Application) CreateUI() {
	a.button = a.factory.CreateButton()
	a.checkbox = a.factory.CreateCheckbox()
}

func (a *Application) Paint() {
	a.button.Paint()
	a.checkbox.Paint()
}

func main() {
	osType := "mac"
	var factory GUIFactory

	if osType == "windows" {
		factory = &WinFactory{}
	} else {
		factory = &MacFactory{}
	}

	app := NewApplication(factory)
	app.CreateUI()
	app.Paint()
}
`
  },
};
