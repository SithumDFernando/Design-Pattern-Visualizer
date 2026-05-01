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
        y: 160,
      },
      {
        id: 'invoker',
        label: 'RemoteControl',
        role: 'abstract',
        fields: ['- command: Command'],
        methods: ['+ setCommand(c)', '+ pressButton()'],
        x: 260,
        y: 40,
      },
      {
        id: 'command_interface',
        label: 'Command',
        role: 'interface',
        methods: ['+ execute()', '+ undo()'],
        x: 480,
        y: 40,
      },
      {
        id: 'command_on',
        label: 'TurnOnCommand',
        role: 'concrete',
        fields: ['- light: Light'],
        methods: ['+ execute()', '+ undo()'],
        x: 360,
        y: 200,
      },
      {
        id: 'command_off',
        label: 'TurnOffCommand',
        role: 'concrete',
        fields: ['- light: Light'],
        methods: ['+ execute()', '+ undo()'],
        x: 600,
        y: 200,
      },
      {
        id: 'receiver',
        label: 'Light (Receiver)',
        role: 'concrete',
        methods: ['+ turnOn()', '+ turnOff()'],
        x: 480,
        y: 340,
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
        codeHighlight: { language: 'typescript', startLine: 23, endLine: 29 },
      },
      {
        id: '2',
        from: 'client',
        to: 'invoker',
        message: 'setCommand(command)',
        explanation: 'Client parameterizes the Invoker (Remote) with the Command.',
        highlightNodes: ['client', 'invoker'],
        codeHighlight: { language: 'typescript', startLine: 66, endLine: 68 },
      },
      {
        id: '3',
        from: 'client',
        to: 'invoker',
        message: 'pressButton()',
        explanation: 'At some later point, a user clicks a UI button, triggering the Invoker.',
        highlightNodes: ['client', 'invoker'],
        codeHighlight: { language: 'typescript', startLine: 70, endLine: 76 },
      },
      {
        id: '4',
        from: 'invoker',
        to: 'command',
        message: 'execute()',
        explanation: 'The Invoker does not know what the command does, it just calls execute().',
        highlightNodes: ['invoker', 'command_interface', 'command_on'],
        codeHighlight: { language: 'typescript', startLine: 32, endLine: 35 },
      },
      {
        id: '5',
        from: 'command',
        to: 'receiver',
        message: 'turnOn()',
        explanation: 'The Command knows exactly which method to call on the Receiver to fulfill the request.',
        highlightNodes: ['command_on', 'receiver'],
        codeHighlight: { language: 'typescript', startLine: 9, endLine: 12 },
      },
      {
        id: '6',
        from: 'receiver',
        to: 'command',
        message: 'Light turns on',
        explanation: 'The Receiver executes the actual business logic.',
        highlightNodes: ['receiver'],
        codeHighlight: { language: 'typescript', startLine: 9, endLine: 12 },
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
  },
};
