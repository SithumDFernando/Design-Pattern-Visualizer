import type { PatternDefinition } from '../types';

export const compositePattern: PatternDefinition = {
  metadata: {
    id: 'composite',
    name: 'Composite',
    type: 'structural',
    difficulty: 2,
    intent: 'Lets you compose objects into tree structures and then work with these structures as if they were individual objects.',
    relatedPatterns: ['builder', 'iterator', 'visitor'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'client',
        label: 'Client',
        role: 'client',
        methods: [],
        x: 40,
        y: 80,
      },
      {
        id: 'component',
        label: 'Graphic',
        role: 'interface',
        methods: ['+ draw()'],
        x: 280,
        y: 80,
      },
      {
        id: 'leaf',
        label: 'Dot',
        role: 'concrete',
        methods: ['+ draw()'],
        x: 200,
        y: 220,
      },
      {
        id: 'composite',
        label: 'CompoundGraphic',
        role: 'concrete',
        fields: ['- children: Graphic[]'],
        methods: ['+ add(child)', '+ remove(child)', '+ draw()'],
        x: 400,
        y: 220,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'component', type: 'uses' },
      { id: 'impl1', from: 'leaf', to: 'component', type: 'implements' },
      { id: 'impl2', from: 'composite', to: 'component', type: 'implements' },
      { id: 'agg', from: 'composite', to: 'component', type: 'association', label: 'children' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'tree', label: 'Tree', role: 'CompoundGraphic' },
      { id: 'leaf', label: 'Dot', role: 'Leaf' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'tree',
        message: 'new CompoundGraphic()',
        explanation: 'Client creates a composite container (tree branch).',
        highlightNodes: ['client', 'composite'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '2',
        from: 'client',
        to: 'leaf',
        message: 'new Dot(1, 2)',
        explanation: 'Client creates a leaf component.',
        highlightNodes: ['client', 'leaf'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '3',
        from: 'client',
        to: 'tree',
        message: 'add(leaf)',
        explanation: 'Client adds the leaf to the composite tree.',
        highlightNodes: ['client', 'composite'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":19,"endLine":20},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":2,"endLine":2},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '4',
        from: 'client',
        to: 'tree',
        message: 'draw()',
        explanation: 'Client calls draw() on the top-level tree component.',
        highlightNodes: ['client', 'composite'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '5',
        from: 'tree',
        to: 'tree',
        message: 'loop children',
        explanation: 'The composite component iterates over its children to delegate the drawing task.',
        highlightNodes: ['composite'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":27,"endLine":29},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":2,"endLine":2}}
      },
      {
        id: '6',
        from: 'tree',
        to: 'leaf',
        message: 'draw()',
        explanation: 'The leaf component receives the draw command and executes it.',
        highlightNodes: ['composite', 'leaf'],
        codeHighlight: {"typescript":{"startLine":14,"endLine":16},"python":{"startLine":13,"endLine":14},"java":{"startLine":17,"endLine":20},"cpp":{"startLine":15,"endLine":17},"go":{"startLine":13,"endLine":15}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Graphic {
  draw(): void;
}

class Dot implements Graphic {
  protected x: number;
  protected y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  draw(): void {
    console.log(\`Draw Dot at (\${this.x}, \${this.y})\`);
  }
}

class CompoundGraphic implements Graphic {
  protected children: Graphic[] = [];

  add(child: Graphic): void {
    this.children.push(child);
  }

  remove(child: Graphic): void {
    const componentIndex = this.children.indexOf(child);
    if (componentIndex !== -1) {
      this.children.splice(componentIndex, 1);
    }
  }

  draw(): void {
    console.log("CompoundGraphic drawing:");
    for (const child of this.children) {
      child.draw();
    }
  }
}

function clientCode() {
  const tree = new CompoundGraphic();
  const branch1 = new CompoundGraphic();
  const leaf1 = new Dot(1, 2);
  const leaf2 = new Dot(3, 4);

  branch1.add(leaf1);
  branch1.add(leaf2);
  tree.add(branch1);

  tree.draw();
}
clientCode();`,
    python: `from abc import ABC, abstractmethod

class Graphic(ABC):
    @abstractmethod
    def draw(self) -> None:
        pass

class Dot(Graphic):
    def __init__(self, x: int, y: int):
        self.x = x
        self.y = y

    def draw(self) -> None:
        print(f"Draw Dot at ({self.x}, {self.y})")

class CompoundGraphic(Graphic):
    def __init__(self):
        self.children = []

    def add(self, child: Graphic) -> None:
        self.children.append(child)

    def remove(self, child: Graphic) -> None:
        if child in self.children:
            self.children.remove(child)

    def draw(self) -> None:
        print("CompoundGraphic drawing:")
        for child in self.children:
            child.draw()

def client_code():
    tree = CompoundGraphic()
    branch1 = CompoundGraphic()
    leaf1 = Dot(1, 2)
    leaf2 = Dot(3, 4)

    branch1.add(leaf1)
    branch1.add(leaf2)
    tree.add(branch1)

    tree.draw()

if __name__ == "__main__":
    client_code()`,
    java: `import java.util.ArrayList;
import java.util.List;

interface Graphic {
    void draw();
}

class Dot implements Graphic {
    protected int x;
    protected int y;

    public Dot(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public void draw() {
        System.out.println("Draw Dot at (" + x + ", " + y + ")");
    }
}

class CompoundGraphic implements Graphic {
    protected List<Graphic> children = new ArrayList<>();

    public void add(Graphic child) {
        children.add(child);
    }

    public void remove(Graphic child) {
        children.remove(child);
    }

    @Override
    public void draw() {
        System.out.println("CompoundGraphic drawing:");
        for (Graphic child : children) {
            child.draw();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        CompoundGraphic tree = new CompoundGraphic();
        CompoundGraphic branch1 = new CompoundGraphic();
        Dot leaf1 = new Dot(1, 2);
        Dot leaf2 = new Dot(3, 4);

        branch1.add(leaf1);
        branch1.add(leaf2);
        tree.add(branch1);

        tree.draw();
    }
}`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>

class Graphic {
public:
    virtual ~Graphic() {}
    virtual void draw() const = 0;
};

class Dot : public Graphic {
protected:
    int x, y;
public:
    Dot(int x, int y) : x(x), y(y) {}
    void draw() const override {
        std::cout << "Draw Dot at (" << x << ", " << y << ")\\n";
    }
};

class CompoundGraphic : public Graphic {
protected:
    std::vector<Graphic*> children;
public:
    void add(Graphic* child) {
        children.push_back(child);
    }
    void remove(Graphic* child) {
        children.erase(std::remove(children.begin(), children.end(), child), children.end());
    }
    void draw() const override {
        std::cout << "CompoundGraphic drawing:\\n";
        for (Graphic* child : children) {
            child->draw();
        }
    }
};

int main() {
    CompoundGraphic tree;
    CompoundGraphic branch1;
    Dot leaf1(1, 2);
    Dot leaf2(3, 4);

    branch1.add(&leaf1);
    branch1.add(&leaf2);
    tree.add(&branch1);

    tree.draw();
    return 0;
}`,
    go: `package main

import "fmt"

type Graphic interface {
	Draw()
}

type Dot struct {
	x, y int
}

func (d *Dot) Draw() {
	fmt.Printf("Draw Dot at (%d, %d)\\n", d.x, d.y)
}

type CompoundGraphic struct {
	children []Graphic
}

func (c *CompoundGraphic) Add(child Graphic) {
	c.children = append(c.children, child)
}

func (c *CompoundGraphic) Remove(child Graphic) {
	for i, v := range c.children {
		if v == child {
			c.children = append(c.children[:i], c.children[i+1:]...)
			break
		}
	}
}

func (c *CompoundGraphic) Draw() {
	fmt.Println("CompoundGraphic drawing:")
	for _, child := range c.children {
		child.Draw()
	}
}

func main() {
	tree := &CompoundGraphic{}
	branch1 := &CompoundGraphic{}
	leaf1 := &Dot{x: 1, y: 2}
	leaf2 := &Dot{x: 3, y: 4}

	branch1.Add(leaf1)
	branch1.Add(leaf2)
	tree.Add(branch1)

	tree.Draw()
}`,
  },
};
