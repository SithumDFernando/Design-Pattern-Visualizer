import type { PatternDefinition } from '../types';

export const commandPattern: PatternDefinition = {
  metadata: {
    id: 'command',
    name: 'Command',
    type: 'behavioral',
    difficulty: 3,
    intent: 'Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.',
    relatedPatterns: ['memento', 'observer', 'strategy', 'composite'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'client',
        label: 'App (Client)',
        role: 'client',
        methods: [],
        x: 40,
        y: 80,
        width: 140,
        height: 60,
      },
      {
        id: 'invoker',
        label: 'RemoteControl',
        role: 'abstract',
        fields: ['- command: Command'],
        methods: ['+ setCommand(c)', '+ pressButton()'],
        x: 240,
        y: 40,
        width: 190,
        height: 110,
      },
      {
        id: 'command_interface',
        label: 'Command',
        role: 'interface',
        methods: ['+ execute()', '+ undo()'],
        x: 500,
        y: 50,
        width: 160,
        height: 80,
      },
      {
        id: 'command_on',
        label: 'TurnOnCommand',
        role: 'concrete',
        fields: ['- light: Light'],
        methods: ['+ execute()', '+ undo()'],
        x: 380,
        y: 220,
        width: 170,
        height: 110,
      },
      {
        id: 'command_off',
        label: 'TurnOffCommand',
        role: 'concrete',
        fields: ['- light: Light'],
        methods: ['+ execute()', '+ undo()'],
        x: 600,
        y: 220,
        width: 170,
        height: 110,
      },
      {
        id: 'receiver',
        label: 'Light (Receiver)',
        role: 'concrete',
        methods: ['+ turnOn()', '+ turnOff()'],
        x: 490,
        y: 390,
        width: 170,
        height: 80,
      },
    ],
    edges: [
      { id: 'e1', from: 'client', to: 'invoker', type: 'uses', label: 'configures' },
      { id: 'e2', from: 'client', to: 'command_on', type: 'creates' },
      { id: 'e3', from: 'client', to: 'receiver', type: 'creates' },
      { id: 'e4', from: 'invoker', to: 'command_interface', type: 'association', label: 'triggers' },
      { id: 'e5', from: 'command_on', to: 'command_interface', type: 'implements' },
      { id: 'e6', from: 'command_off', to: 'command_interface', type: 'implements' },
      { id: 'e7', from: 'command_on', to: 'receiver', type: 'association', label: 'calls turnOn' },
      { id: 'e8', from: 'command_off', to: 'receiver', type: 'association', label: 'calls turnOff' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'App Client', role: 'Client' },
      { id: 'invoker', label: 'Remote', role: 'Invoker' },
      { id: 'command', label: 'TurnOnCommand', role: 'Command' },
      { id: 'receiver', label: 'Light', role: 'Receiver' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'command',
        message: 'new TurnOnCommand(light)',
        explanation: 'Client creates a concrete Command object and passes the Receiver (Light) to it.',
        highlightNodes: ['client', 'command_on', 'receiver'],
        codeHighlight: {
          typescript: { startLine: 99, endLine: 100 },
          python: { startLine: 52, endLine: 53 },
          java: { startLine: 50, endLine: 51 },
          cpp: { startLine: 49, endLine: 50 },
          go: { startLine: 53, endLine: 54 }
        },
      },
      {
        id: '2',
        from: 'client',
        to: 'invoker',
        message: 'setCommand(command)',
        explanation: 'Client parameterizes the Invoker (Remote) with the Command.',
        highlightNodes: ['client', 'invoker'],
        codeHighlight: {
          typescript: { startLine: 105, endLine: 105 },
          python: { startLine: 56, endLine: 56 },
          java: { startLine: 54, endLine: 54 },
          cpp: { startLine: 53, endLine: 53 },
          go: { startLine: 57, endLine: 57 }
        },
      },
      {
        id: '3',
        from: 'client',
        to: 'invoker',
        message: 'pressButton()',
        explanation: 'At some later point, a user clicks a UI button, triggering the Invoker.',
        highlightNodes: ['client', 'invoker'],
        codeHighlight: {
          typescript: { startLine: 106, endLine: 106 },
          python: { startLine: 57, endLine: 57 },
          java: { startLine: 55, endLine: 55 },
          cpp: { startLine: 54, endLine: 54 },
          go: { startLine: 58, endLine: 58 }
        },
      },
      {
        id: '4',
        from: 'invoker',
        to: 'command',
        message: 'execute()',
        explanation: 'The Invoker does not know what the command does, it just calls execute().',
        highlightNodes: ['invoker', 'command_interface', 'command_on'],
        codeHighlight: {
          typescript: { startLine: 77, endLine: 78 },
          python: { startLine: 43, endLine: 44 },
          java: { startLine: 41, endLine: 42 },
          cpp: { startLine: 42, endLine: 43 },
          go: { startLine: 47, endLine: 47 }
        },
      },
      {
        id: '5',
        from: 'command',
        to: 'receiver',
        message: 'turnOn()',
        explanation: 'The Command knows exactly which method to call on the Receiver to fulfill the request.',
        highlightNodes: ['command_on', 'receiver'],
        codeHighlight: {
          typescript: { startLine: 38, endLine: 38 },
          python: { startLine: 23, endLine: 24 },
          java: { startLine: 26, endLine: 27 },
          cpp: { startLine: 29, endLine: 29 },
          go: { startLine: 28, endLine: 29 }
        },
      },
      {
        id: '6',
        from: 'receiver',
        to: 'command',
        message: 'Light turns on',
        explanation: 'The Receiver executes the actual business logic.',
        highlightNodes: ['receiver'],
        codeHighlight: {
          typescript: { startLine: 14, endLine: 15 },
          python: { startLine: 12, endLine: 14 },
          java: { startLine: 10, endLine: 12 },
          cpp: { startLine: 15, endLine: 17 },
          go: { startLine: 14, endLine: 16 }
        },
      },
    ],
  },
  codeExamples: {
    typescript: `// The Command interface declares a method for executing a command.
// Often, it also includes an undo() method for reverting the execution.
interface Command {
  execute(): void;
  undo(): void;
}

// The Receiver classes contain some important business logic. They know how to
// perform all kinds of operations, associated with carrying out a request. In
// fact, any class may serve as a Receiver.
class Light {
  private isOn: boolean = false;

  public turnOn(): void {
    this.isOn = true;
    console.log("Light is ON");
  }

  public turnOff(): void {
    this.isOn = false;
    console.log("Light is OFF");
  }
}

// Concrete Commands implement various kinds of requests. A concrete command isn't
// supposed to perform the work on its own, but rather to pass the call to one of
// the business logic objects (receivers).
class TurnOnLightCommand implements Command {
  private light: Light;

  // The command takes the receiver via its constructor.
  constructor(light: Light) {
    this.light = light;
  }

  // Commands can delegate operations to any methods of a receiver.
  public execute(): void {
    console.log("TurnOnLightCommand: Delegating 'turnOn' to the Light receiver.");
    this.light.turnOn();
  }

  public undo(): void {
    console.log("TurnOnLightCommand (Undo): Delegating 'turnOff' to the Light receiver.");
    this.light.turnOff();
  }
}

class TurnOffLightCommand implements Command {
  private light: Light;

  constructor(light: Light) {
    this.light = light;
  }

  public execute(): void {
    console.log("TurnOffLightCommand: Delegating 'turnOff' to the Light receiver.");
    this.light.turnOff();
  }

  public undo(): void {
    console.log("TurnOffLightCommand (Undo): Delegating 'turnOn' to the Light receiver.");
    this.light.turnOn();
  }
}

// The Invoker is associated with one or several commands. It sends a request to the command.
class RemoteControl {
  private commandHistory: Command[] = [];
  private activeCommand: Command | null = null;

  public setCommand(command: Command): void {
    this.activeCommand = command;
  }

  public pressButton(): void {
    if (this.activeCommand) {
      this.activeCommand.execute();
      this.commandHistory.push(this.activeCommand);
    } else {
      console.log("Remote: No command assigned to button.");
    }
  }

  public pressUndo(): void {
    const lastCommand = this.commandHistory.pop();
    if (lastCommand) {
      console.log("Remote: Reverting last action...");
      lastCommand.undo();
    } else {
      console.log("Remote: Nothing to undo.");
    }
  }
}

// The client code parameterizes the Invoker with concrete commands linked to receivers.
function clientCode() {
  console.log("--- Setting up the Smart Home App ---");
  const livingRoomLight = new Light();
  const turnOnCommand = new TurnOnLightCommand(livingRoomLight);
  const turnOffCommand = new TurnOffLightCommand(livingRoomLight);

  const remote = new RemoteControl();

  console.log("\\n--- User presses ON button ---");
  remote.setCommand(turnOnCommand);
  remote.pressButton();

  console.log("\\n--- User presses OFF button ---");
  remote.setCommand(turnOffCommand);
  remote.pressButton();

  console.log("\\n--- User regrets turning it off, presses UNDO ---");
  remote.pressUndo();
  
  console.log("\\n--- User presses UNDO again ---");
  remote.pressUndo();
}

clientCode();
`,
    python: `from abc import ABC, abstractmethod

class Command(ABC):
    @abstractmethod
    def execute(self): pass
    @abstractmethod
    def undo(self): pass

class Light:
    def __init__(self):
        self.is_on = False
    def turn_on(self):
        self.is_on = True
        print("Light is ON")
    def turn_off(self):
        self.is_on = False
        print("Light is OFF")

class TurnOnLightCommand(Command):
    def __init__(self, light: Light):
        self.light = light
    def execute(self):
        self.light.turn_on()
    def undo(self):
        self.light.turn_off()

class TurnOffLightCommand(Command):
    def __init__(self, light: Light):
        self.light = light
    def execute(self):
        self.light.turn_off()
    def undo(self):
        self.light.turn_on()

class RemoteControl:
    def __init__(self):
        self.history = []
        self.active_command = None
    def set_command(self, command: Command):
        self.active_command = command
    def press_button(self):
        if self.active_command:
            self.active_command.execute()
            self.history.append(self.active_command)
    def press_undo(self):
        if self.history:
            self.history.pop().undo()

def client_code():
    light = Light()
    turn_on = TurnOnLightCommand(light)
    
    remote = RemoteControl()
    remote.set_command(turn_on)
    remote.press_button()`,
    java: `import java.util.Stack;

interface Command {
    void execute();
    void undo();
}

class Light {
    private boolean isOn = false;
    public void turnOn() {
        isOn = true;
        System.out.println("Light is ON");
    }
    public void turnOff() {
        isOn = false;
        System.out.println("Light is OFF");
    }
}

class TurnOnLightCommand implements Command {
    private Light light;
    public TurnOnLightCommand(Light light) {
        this.light = light;
    }
    public void execute() {
        light.turnOn();
    }
    public void undo() {
        light.turnOff();
    }
}

class RemoteControl {
    private Stack<Command> history = new Stack<>();
    private Command activeCommand;

    public void setCommand(Command command) {
        this.activeCommand = command;
    }
    public void pressButton() {
        if (activeCommand != null) {
            activeCommand.execute();
            history.push(activeCommand);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Light light = new Light();
        Command turnOn = new TurnOnLightCommand(light);
        
        RemoteControl remote = new RemoteControl();
        remote.setCommand(turnOn);
        remote.pressButton();
    }
}`,
    cpp: `#include <iostream>
#include <stack>
#include <memory>

class Command {
public:
    virtual ~Command() = default;
    virtual void execute() = 0;
    virtual void undo() = 0;
};

class Light {
    bool isOn = false;
public:
    void turnOn() {
        isOn = true;
        std::cout << "Light is ON\\n";
    }
    void turnOff() {
        isOn = false;
        std::cout << "Light is OFF\\n";
    }
};

class TurnOnLightCommand : public Command {
    std::shared_ptr<Light> light;
public:
    TurnOnLightCommand(std::shared_ptr<Light> l) : light(l) {}
    void execute() override { light->turnOn(); }
    void undo() override { light->turnOff(); }
};

class RemoteControl {
    std::stack<std::shared_ptr<Command>> history;
    std::shared_ptr<Command> activeCommand;
public:
    void setCommand(std::shared_ptr<Command> c) {
        activeCommand = c;
    }
    void pressButton() {
        if (activeCommand) {
            activeCommand->execute();
            history.push(activeCommand);
        }
    }
};

int main() {
    auto light = std::make_shared<Light>();
    auto turnOn = std::make_shared<TurnOnLightCommand>(light);
    
    RemoteControl remote;
    remote.setCommand(turnOn);
    remote.pressButton();
}`,
    go: `package main

import "fmt"

type Command interface {
	Execute()
	Undo()
}

type Light struct {
	isOn bool
}

func (l *Light) TurnOn() {
	l.isOn = true
	fmt.Println("Light is ON")
}

func (l *Light) TurnOff() {
	l.isOn = false
	fmt.Println("Light is OFF")
}

type TurnOnLightCommand struct {
	light *Light
}

func (c *TurnOnLightCommand) Execute() {
	c.light.TurnOn()
}

func (c *TurnOnLightCommand) Undo() {
	c.light.TurnOff()
}

type RemoteControl struct {
	history       []Command
	activeCommand Command
}

func (r *RemoteControl) SetCommand(c Command) {
	r.activeCommand = c
}

func (r *RemoteControl) PressButton() {
	if r.activeCommand != nil {
		r.activeCommand.Execute()
		r.history = append(r.history, r.activeCommand)
	}
}

func main() {
	light := &Light{}
	turnOn := &TurnOnLightCommand{light: light}

	remote := &RemoteControl{}
	remote.SetCommand(turnOn)
	remote.PressButton()
}
`
  },
};
