import type { PatternDefinition } from '../types';

export const bridgePattern: PatternDefinition = {
  metadata: {
    id: 'bridge',
    name: 'Bridge',
    type: 'structural',
    difficulty: 2,
    intent: 'Lets you split a large class or a set of closely related classes into two separate hierarchies—abstraction and implementation.',
    relatedPatterns: ['abstract-factory', 'builder'],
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
        id: 'abstraction',
        label: 'RemoteControl',
        role: 'abstract',
        fields: ['# device: Device'],
        methods: ['+ togglePower()', '+ volumeDown()', '+ volumeUp()'],
        x: 200,
        y: 80,
      },
      {
        id: 'implementor',
        label: 'Device',
        role: 'interface',
        methods: ['+ isEnabled(): bool', '+ enable()', '+ disable()', '+ setVolume(pct)'],
        x: 460,
        y: 80,
      },
      {
        id: 'concrete-impl-1',
        label: 'Tv',
        role: 'concrete',
        methods: ['+ isEnabled()', '+ enable()', '+ disable()', '+ setVolume(pct)'],
        x: 360,
        y: 260,
      },
      {
        id: 'concrete-impl-2',
        label: 'Radio',
        role: 'concrete',
        methods: ['+ isEnabled()', '+ enable()', '+ disable()', '+ setVolume(pct)'],
        x: 560,
        y: 260,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'abstraction', type: 'uses' },
      { id: 'bridge', from: 'abstraction', to: 'implementor', type: 'association', label: 'bridge' },
      { id: 'impl1', from: 'concrete-impl-1', to: 'implementor', type: 'implements' },
      { id: 'impl2', from: 'concrete-impl-2', to: 'implementor', type: 'implements' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'remote', label: 'Remote', role: 'Abstraction' },
      { id: 'tv', label: 'TV', role: 'Implementor' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'tv',
        message: 'new Tv()',
        explanation: 'Client initializes a concrete implementor (TV).',
        highlightNodes: ['client', 'concrete-impl-1'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":32,"endLine":50},"java":{"startLine":32,"endLine":57},"cpp":{"startLine":29,"endLine":54},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '2',
        from: 'client',
        to: 'remote',
        message: 'new RemoteControl(tv)',
        explanation: 'Client creates the abstraction (Remote) and links it to the implementor (TV).',
        highlightNodes: ['client', 'abstraction'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":7,"endLine":7},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '3',
        from: 'client',
        to: 'remote',
        message: 'togglePower()',
        explanation: 'Client uses the abstraction interface.',
        highlightNodes: ['client', 'abstraction'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":36,"endLine":41},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":4,"endLine":4},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '4',
        from: 'remote',
        to: 'tv',
        message: 'enable()',
        explanation: 'Abstraction delegates the work to the implementor.',
        highlightNodes: ['abstraction', 'concrete-impl-1'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":21,"endLine":23},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":1,"endLine":1},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '5',
        from: 'client',
        to: 'remote',
        message: 'volumeUp()',
        explanation: 'Client changes volume via abstraction.',
        highlightNodes: ['client', 'abstraction'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":47,"endLine":49},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":6,"endLine":6},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '6',
        from: 'remote',
        to: 'tv',
        message: 'setVolume(newVol)',
        explanation: 'Abstraction delegates the volume change to the implementor.',
        highlightNodes: ['abstraction', 'concrete-impl-1'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":28,"endLine":30},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":1,"endLine":1}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Device {
  isEnabled(): boolean;
  enable(): void;
  disable(): void;
  getVolume(): number;
  setVolume(percent: number): void;
}

class Tv implements Device {
  private on = false;
  private volume = 30;

  isEnabled() { return this.on; }
  enable() { this.on = true; console.log("TV is ON"); }
  disable() { this.on = false; console.log("TV is OFF"); }
  getVolume() { return this.volume; }
  setVolume(percent: number) { this.volume = percent; console.log(\`TV volume: \${this.volume}\`); }
}

class RemoteControl {
  protected device: Device;

  constructor(device: Device) {
    this.device = device;
  }

  togglePower() {
    console.log("Remote: power toggle");
    if (this.device.isEnabled()) {
      this.device.disable();
    } else {
      this.device.enable();
    }
  }

  volumeDown() {
    console.log("Remote: volume down");
    this.device.setVolume(this.device.getVolume() - 10);
  }

  volumeUp() {
    console.log("Remote: volume up");
    this.device.setVolume(this.device.getVolume() + 10);
  }
}

function clientCode() {
  const tv = new Tv();
  const remote = new RemoteControl(tv);
  remote.togglePower();
  remote.volumeUp();
}
clientCode();`,
    python: `from abc import ABC, abstractmethod

class Device(ABC):
    @abstractmethod
    def is_enabled(self) -> bool: pass
    @abstractmethod
    def enable(self) -> None: pass
    @abstractmethod
    def disable(self) -> None: pass
    @abstractmethod
    def get_volume(self) -> int: pass
    @abstractmethod
    def set_volume(self, percent: int) -> None: pass

class Tv(Device):
    def __init__(self):
        self._on = False
        self._volume = 30

    def is_enabled(self) -> bool: return self._on
    def enable(self) -> None:
        self._on = True
        print("TV is ON")
    def disable(self) -> None:
        self._on = False
        print("TV is OFF")
    def get_volume(self) -> int: return self._volume
    def set_volume(self, percent: int) -> None:
        self._volume = percent
        print(f"TV volume: {self._volume}")

class RemoteControl:
    def __init__(self, device: Device):
        self.device = device

    def toggle_power(self) -> None:
        print("Remote: power toggle")
        if self.device.is_enabled():
            self.device.disable()
        else:
            self.device.enable()

    def volume_down(self) -> None:
        print("Remote: volume down")
        self.device.set_volume(self.device.get_volume() - 10)

    def volume_up(self) -> None:
        print("Remote: volume up")
        self.device.set_volume(self.device.get_volume() + 10)

def client_code():
    tv = Tv()
    remote = RemoteControl(tv)
    remote.toggle_power()
    remote.volume_up()

if __name__ == "__main__":
    client_code()`,
    java: `interface Device {
    boolean isEnabled();
    void enable();
    void disable();
    int getVolume();
    void setVolume(int percent);
}

class Tv implements Device {
    private boolean on = false;
    private int volume = 30;

    @Override
    public boolean isEnabled() { return on; }

    @Override
    public void enable() { on = true; System.out.println("TV is ON"); }

    @Override
    public void disable() { on = false; System.out.println("TV is OFF"); }

    @Override
    public int getVolume() { return volume; }

    @Override
    public void setVolume(int percent) {
        volume = percent;
        System.out.println("TV volume: " + volume);
    }
}

class RemoteControl {
    protected Device device;

    public RemoteControl(Device device) {
        this.device = device;
    }

    public void togglePower() {
        System.out.println("Remote: power toggle");
        if (device.isEnabled()) {
            device.disable();
        } else {
            device.enable();
        }
    }

    public void volumeDown() {
        System.out.println("Remote: volume down");
        device.setVolume(device.getVolume() - 10);
    }

    public void volumeUp() {
        System.out.println("Remote: volume up");
        device.setVolume(device.getVolume() + 10);
    }
}

public class Main {
    public static void main(String[] args) {
        Tv tv = new Tv();
        RemoteControl remote = new RemoteControl(tv);
        remote.togglePower();
        remote.volumeUp();
    }
}`,
    cpp: `#include <iostream>

class Device {
public:
    virtual ~Device() {}
    virtual bool isEnabled() const = 0;
    virtual void enable() = 0;
    virtual void disable() = 0;
    virtual int getVolume() const = 0;
    virtual void setVolume(int percent) = 0;
};

class Tv : public Device {
private:
    bool on = false;
    int volume = 30;

public:
    bool isEnabled() const override { return on; }
    void enable() override { on = true; std::cout << "TV is ON\\n"; }
    void disable() override { on = false; std::cout << "TV is OFF\\n"; }
    int getVolume() const override { return volume; }
    void setVolume(int percent) override {
        volume = percent;
        std::cout << "TV volume: " << volume << "\\n";
    }
};

class RemoteControl {
protected:
    Device* device;

public:
    RemoteControl(Device* device) : device(device) {}

    void togglePower() {
        std::cout << "Remote: power toggle\\n";
        if (device->isEnabled()) {
            device->disable();
        } else {
            device->enable();
        }
    }

    void volumeDown() {
        std::cout << "Remote: volume down\\n";
        device->setVolume(device->getVolume() - 10);
    }

    void volumeUp() {
        std::cout << "Remote: volume up\\n";
        device->setVolume(device->getVolume() + 10);
    }
};

int main() {
    Tv tv;
    RemoteControl remote(&tv);
    remote.togglePower();
    remote.volumeUp();
    return 0;
}`,
    go: `package main

import "fmt"

type Device interface {
	IsEnabled() bool
	Enable()
	Disable()
	GetVolume() int
	SetVolume(percent int)
}

type Tv struct {
	on     bool
	volume int
}

func (t *Tv) IsEnabled() bool { return t.on }
func (t *Tv) Enable() { t.on = true; fmt.Println("TV is ON") }
func (t *Tv) Disable() { t.on = false; fmt.Println("TV is OFF") }
func (t *Tv) GetVolume() int { return t.volume }
func (t *Tv) SetVolume(percent int) {
	t.volume = percent
	fmt.Printf("TV volume: %d\\n", t.volume)
}

type RemoteControl struct {
	device Device
}

func NewRemoteControl(device Device) *RemoteControl {
	return &RemoteControl{device: device}
}

func (r *RemoteControl) TogglePower() {
	fmt.Println("Remote: power toggle")
	if r.device.IsEnabled() {
		r.device.Disable()
	} else {
		r.device.Enable()
	}
}

func (r *RemoteControl) VolumeDown() {
	fmt.Println("Remote: volume down")
	r.device.SetVolume(r.device.GetVolume() - 10)
}

func (r *RemoteControl) VolumeUp() {
	fmt.Println("Remote: volume up")
	r.device.SetVolume(r.device.GetVolume() + 10)
}

func main() {
	tv := &Tv{volume: 30}
	remote := NewRemoteControl(tv)
	remote.TogglePower()
	remote.VolumeUp()
}`,
  },
};
