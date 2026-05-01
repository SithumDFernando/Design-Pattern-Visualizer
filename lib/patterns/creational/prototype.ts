import type { PatternDefinition } from '../types';

export const prototypePattern: PatternDefinition = {
  metadata: {
    id: 'prototype',
    name: 'Prototype',
    type: 'creational',
    difficulty: 1,
    intent: 'Let you copy existing objects without making your code dependent on their classes.',
    relatedPatterns: ['abstract-factory', 'builder', 'singleton', 'command'],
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
        id: 'prototype',
        label: 'Shape',
        role: 'interface',
        methods: ['+ clone(): Shape'],
        x: 280,
        y: 80,
      },
      {
        id: 'concrete-prototype-1',
        label: 'Circle',
        role: 'concrete',
        fields: ['- x: int', '- y: int', '- color: string'],
        methods: ['+ clone(): Shape'],
        x: 200,
        y: 220,
      },
      {
        id: 'concrete-prototype-2',
        label: 'Rectangle',
        role: 'concrete',
        fields: ['- width: int', '- height: int'],
        methods: ['+ clone(): Shape'],
        x: 360,
        y: 220,
      },
    ],
    edges: [
      { id: 'uses', from: 'client', to: 'prototype', type: 'uses', label: 'uses' },
      { id: 'impl1', from: 'concrete-prototype-1', to: 'prototype', type: 'implements' },
      { id: 'impl2', from: 'concrete-prototype-2', to: 'prototype', type: 'implements' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'original', label: 'Circle Prototype', role: 'Original' },
      { id: 'clone', label: 'Cloned Circle', role: 'Clone' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'original',
        message: 'new Circle(10, 20, "Red")',
        explanation: 'Client creates an original circle object to serve as a prototype.',
        highlightNodes: ['client', 'concrete-prototype-1'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":3,"endLine":3}}
      },
      {
        id: '2',
        from: 'client',
        to: 'original',
        message: 'clone()',
        explanation: 'Client requests a clone of the original object without knowing its exact concrete class.',
        highlightNodes: ['client', 'prototype'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":3,"endLine":3}}
      },
      {
        id: '3',
        from: 'original',
        to: 'clone',
        message: 'new Circle(this.x, this.y, this.color)',
        explanation: 'The Circle prototype implements clone() by instantiating a new Circle and copying its own field values.',
        highlightNodes: ['concrete-prototype-1'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":19,"endLine":21},"java":{"startLine":30,"endLine":33},"cpp":{"startLine":18,"endLine":21},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '4',
        from: 'client',
        to: 'clone',
        message: 'clone.color = "Blue"',
        explanation: 'The client receives the newly cloned object and can independently modify its state.',
        highlightNodes: ['client'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":3,"endLine":3},"go":{"startLine":3,"endLine":3}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Shape {
  clone(): Shape;
  draw(): void;
}

class Circle implements Shape {
  public x: number;
  public y: number;
  public color: string;

  constructor(x: number, y: number, color: string) {
    this.x = x;
    this.y = y;
    this.color = color;
  }

  public clone(): Shape {
    console.log(\`Cloning Circle: x=\${this.x}, y=\${this.y}, color=\${this.color}\`);
    return new Circle(this.x, this.y, this.color);
  }

  public draw(): void {
    console.log(\`Drawing a \${this.color} Circle at (\${this.x}, \${this.y})\`);
  }
}

// Client code
function clientCode() {
  const original = new Circle(10, 20, "Red");
  const copy = original.clone() as Circle;
  copy.color = "Blue";
  
  original.draw();
  copy.draw();
}

clientCode();`,
    python: `import copy
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def clone(self) -> 'Shape':
        pass
    
    @abstractmethod
    def draw(self) -> None:
        pass

class Circle(Shape):
    def __init__(self, x: int, y: int, color: str):
        self.x = x
        self.y = y
        self.color = color

    def clone(self) -> 'Shape':
        print(f"Cloning Circle: x={self.x}, y={self.y}, color={self.color}")
        return copy.deepcopy(self)

    def draw(self) -> None:
        print(f"Drawing a {self.color} Circle at ({self.x}, {self.y})")

def client_code():
    original = Circle(10, 20, "Red")
    clone_shape = original.clone()
    clone_shape.color = "Blue"
    
    original.draw()
    clone_shape.draw()

if __name__ == "__main__":
    client_code()`,
    java: `class Shape implements Cloneable {
    public int x;
    public int y;
    public String color;

    public Shape(int x, int y, String color) {
        this.x = x;
        this.y = y;
        this.color = color;
    }

    public Shape clone() {
        try {
            return (Shape) super.clone();
        } catch (CloneNotSupportedException e) {
            return null;
        }
    }
    
    public void draw() {}
}

class Circle extends Shape {
    public Circle(int x, int y, String color) {
        super(x, y, color);
    }

    @Override
    public Shape clone() {
        System.out.println("Cloning Circle: x=" + x + ", y=" + y + ", color=" + color);
        return new Circle(this.x, this.y, this.color);
    }

    @Override
    public void draw() {
        System.out.println("Drawing a " + color + " Circle at (" + x + ", " + y + ")");
    }
}

public class Main {
    public static void main(String[] args) {
        Circle original = new Circle(10, 20, "Red");
        Circle clone = (Circle) original.clone();
        clone.color = "Blue";
        
        original.draw();
        clone.draw();
    }
}`,
    cpp: `#include <iostream>
#include <string>

class Shape {
public:
    virtual ~Shape() {}
    virtual Shape* clone() const = 0;
    virtual void draw() const = 0;
};

class Circle : public Shape {
public:
    int x, y;
    std::string color;

    Circle(int x, int y, std::string color) : x(x), y(y), color(color) {}

    Shape* clone() const override {
        std::cout << "Cloning Circle: x=" << x << ", y=" << y << ", color=" << color << "\\n";
        return new Circle(*this);
    }

    void draw() const override {
        std::cout << "Drawing a " << color << " Circle at (" << x << ", " << y << ")\\n";
    }
};

int main() {
    Circle* original = new Circle(10, 20, "Red");
    Circle* cloneShape = static_cast<Circle*>(original->clone());
    cloneShape->color = "Blue";

    original->draw();
    cloneShape->draw();

    delete original;
    delete cloneShape;
    return 0;
}`,
    go: `package main

import "fmt"

type Shape interface {
	Clone() Shape
	Draw()
}

type Circle struct {
	x, y  int
	color string
}

func (c *Circle) Clone() Shape {
	fmt.Printf("Cloning Circle: x=%d, y=%d, color=%s\\n", c.x, c.y, c.color)
	return &Circle{x: c.x, y: c.y, color: c.color}
}

func (c *Circle) Draw() {
	fmt.Printf("Drawing a %s Circle at (%d, %d)\\n", c.color, c.x, c.y)
}

func main() {
	original := &Circle{x: 10, y: 20, color: "Red"}
	cloneShape := original.Clone().(*Circle)
	cloneShape.color = "Blue"

	original.Draw()
	cloneShape.Draw()
}`,
  },
};
