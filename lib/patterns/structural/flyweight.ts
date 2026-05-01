import type { PatternDefinition } from '../types';

export const flyweightPattern: PatternDefinition = {
  metadata: {
    id: 'flyweight',
    name: 'Flyweight',
    type: 'structural',
    difficulty: 3,
    intent: 'Lets you fit more objects into the available amount of RAM by sharing common parts of state between multiple objects instead of keeping all of the data in each object.',
    relatedPatterns: ['composite', 'facade', 'singleton'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'client',
        label: 'Client',
        role: 'client',
        methods: [],
        x: 40,
        y: 160,
      },
      {
        id: 'factory',
        label: 'TreeFactory',
        role: 'concrete',
        fields: ['- cache: Map'],
        methods: ['+ getTreeType()'],
        x: 240,
        y: 80,
      },
      {
        id: 'flyweight',
        label: 'TreeType',
        role: 'concrete',
        fields: ['- name: string', '- color: string'],
        methods: ['+ draw(x, y)'],
        x: 480,
        y: 80,
      },
      {
        id: 'context',
        label: 'Tree',
        role: 'concrete',
        fields: ['- x: int', '- y: int', '- type: TreeType'],
        methods: ['+ draw()'],
        x: 240,
        y: 240,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'factory', type: 'uses' },
      { id: 'use2', from: 'client', to: 'context', type: 'creates' },
      { id: 'assoc1', from: 'factory', to: 'flyweight', type: 'creates' },
      { id: 'assoc2', from: 'context', to: 'flyweight', type: 'association', label: 'intrinsic state' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'factory', label: 'Factory', role: 'Cache' },
      { id: 'tree', label: 'Tree', role: 'Context' },
      { id: 'type', label: 'TreeType', role: 'Flyweight' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'factory',
        message: 'getTreeType("Oak", "Green")',
        explanation: 'Client requests a flyweight object with specific intrinsic state.',
        highlightNodes: ['client', 'factory'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":4,"endLine":4},"go":{"startLine":4,"endLine":4}}
      },
      {
        id: '2',
        from: 'factory',
        to: 'client',
        message: 'return new TreeType',
        explanation: 'Factory creates a new flyweight since it does not exist in the cache.',
        highlightNodes: ['factory', 'flyweight'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":13,"endLine":21},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":2,"endLine":2},"go":{"startLine":2,"endLine":3}}
      },
      {
        id: '3',
        from: 'client',
        to: 'tree',
        message: 'new Tree(10, 20, type)',
        explanation: 'Client creates the context object, passing extrinsic state (x,y) and the flyweight reference.',
        highlightNodes: ['client', 'context'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":4,"endLine":4},"go":{"startLine":4,"endLine":4}}
      },
      {
        id: '4',
        from: 'client',
        to: 'factory',
        message: 'getTreeType("Oak", "Green")',
        explanation: 'Client requests another flyweight with the same intrinsic state.',
        highlightNodes: ['client', 'factory'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":1,"endLine":1},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":4,"endLine":4},"go":{"startLine":4,"endLine":4}}
      },
      {
        id: '5',
        from: 'factory',
        to: 'client',
        message: 'return existing TreeType',
        explanation: 'Factory finds the flyweight in the cache and returns the shared instance, saving memory.',
        highlightNodes: ['factory', 'flyweight'],
        codeHighlight: {"typescript":{"startLine":25,"endLine":27},"python":{"startLine":20,"endLine":21},"java":{"startLine":30,"endLine":32},"cpp":{"startLine":28,"endLine":30},"go":{"startLine":22,"endLine":24}}
      },
      {
        id: '6',
        from: 'client',
        to: 'tree',
        message: 'draw()',
        explanation: 'Client calls draw on the context, which delegates to the shared flyweight, passing its extrinsic state.',
        highlightNodes: ['context', 'flyweight'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":29,"endLine":30},"java":{"startLine":1,"endLine":1},"cpp":{"startLine":4,"endLine":4},"go":{"startLine":4,"endLine":4}}
      },
    ],
  },
  codeExamples: {
    typescript: `class TreeType {
  private name: string;
  private color: string;
  private texture: string;

  constructor(name: string, color: string, texture: string) {
    this.name = name;
    this.color = color;
    this.texture = texture;
  }

  draw(canvas: string, x: number, y: number): void {
    console.log(\`Drawing [\${this.name}] tree at (\${x}, \${y}) with color \${this.color}\`);
  }
}

class TreeFactory {
  static treeTypes: Record<string, TreeType> = {};

  static getTreeType(name: string, color: string, texture: string): TreeType {
    const key = name + "_" + color + "_" + texture;
    if (!this.treeTypes[key]) {
      console.log(\`TreeFactory: Creating new TreeType: \${name}\`);
      this.treeTypes[key] = new TreeType(name, color, texture);
    } else {
      console.log(\`TreeFactory: Reusing existing TreeType: \${name}\`);
    }
    return this.treeTypes[key];
  }
}

class Tree {
  private x: number;
  private y: number;
  private type: TreeType;

  constructor(x: number, y: number, type: TreeType) {
    this.x = x;
    this.y = y;
    this.type = type;
  }

  draw(canvas: string): void {
    this.type.draw(canvas, this.x, this.y);
  }
}

function clientCode() {
  const type1 = TreeFactory.getTreeType("Oak", "Green", "Rough");
  const tree1 = new Tree(10, 20, type1);
  tree1.draw("Canvas");

  const type2 = TreeFactory.getTreeType("Oak", "Green", "Rough");
  const tree2 = new Tree(30, 40, type2);
  tree2.draw("Canvas");
}
clientCode();`,
    python: `class TreeType:
    def __init__(self, name: str, color: str, texture: str):
        self.name = name
        self.color = color
        self.texture = texture

    def draw(self, canvas: str, x: int, y: int) -> None:
        print(f"Drawing [{self.name}] tree at ({x}, {y}) with color {self.color}")

class TreeFactory:
    _tree_types = {}

    @classmethod
    def get_tree_type(cls, name: str, color: str, texture: str) -> TreeType:
        key = f"{name}_{color}_{texture}"
        if key not in cls._tree_types:
            print(f"TreeFactory: Creating new TreeType: {name}")
            cls._tree_types[key] = TreeType(name, color, texture)
        else:
            print(f"TreeFactory: Reusing existing TreeType: {name}")
        return cls._tree_types[key]

class Tree:
    def __init__(self, x: int, y: int, tree_type: TreeType):
        self.x = x
        self.y = y
        self.type = tree_type

    def draw(self, canvas: str) -> None:
        self.type.draw(canvas, self.x, self.y)

def client_code():
    type1 = TreeFactory.get_tree_type("Oak", "Green", "Rough")
    tree1 = Tree(10, 20, type1)
    tree1.draw("Canvas")

    type2 = TreeFactory.get_tree_type("Oak", "Green", "Rough")
    tree2 = Tree(30, 40, type2)
    tree2.draw("Canvas")

if __name__ == "__main__":
    client_code()`,
    java: `import java.util.HashMap;
import java.util.Map;

class TreeType {
    private String name;
    private String color;
    private String texture;

    public TreeType(String name, String color, String texture) {
        this.name = name;
        this.color = color;
        this.texture = texture;
    }

    public void draw(String canvas, int x, int y) {
        System.out.println("Drawing [" + name + "] tree at (" + x + ", " + y + ") with color " + color);
    }
}

class TreeFactory {
    static Map<String, TreeType> treeTypes = new HashMap<>();

    public static TreeType getTreeType(String name, String color, String texture) {
        String key = name + "_" + color + "_" + texture;
        TreeType type = treeTypes.get(key);
        if (type == null) {
            System.out.println("TreeFactory: Creating new TreeType: " + name);
            type = new TreeType(name, color, texture);
            treeTypes.put(key, type);
        } else {
            System.out.println("TreeFactory: Reusing existing TreeType: " + name);
        }
        return type;
    }
}

class Tree {
    private int x;
    private int y;
    private TreeType type;

    public Tree(int x, int y, TreeType type) {
        this.x = x;
        this.y = y;
        this.type = type;
    }

    public void draw(String canvas) {
        type.draw(canvas, x, y);
    }
}

public class Main {
    public static void main(String[] args) {
        TreeType type1 = TreeFactory.getTreeType("Oak", "Green", "Rough");
        Tree Tree1 = new Tree(10, 20, type1);
        Tree1.draw("Canvas");

        TreeType type2 = TreeFactory.getTreeType("Oak", "Green", "Rough");
        Tree Tree2 = new Tree(30, 40, type2);
        Tree2.draw("Canvas");
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <unordered_map>

class TreeType {
private:
    std::string name;
    std::string color;
    std::string texture;
public:
    TreeType(std::string n, std::string c, std::string t) : name(n), color(c), texture(t) {}
    
    void draw(const std::string& canvas, int x, int y) const {
        std::cout << "Drawing [" << name << "] tree at (" << x << ", " << y << ") with color " << color << "\\n";
    }
};

class TreeFactory {
private:
    static std::unordered_map<std::string, TreeType*> treeTypes;
public:
    static TreeType* getTreeType(const std::string& name, const std::string& color, const std::string& texture) {
        std::string key = name + "_" + color + "_" + texture;
        if (treeTypes.find(key) == treeTypes.end()) {
            std::cout << "TreeFactory: Creating new TreeType: " << name << "\\n";
            treeTypes[key] = new TreeType(name, color, texture);
        } else {
            std::cout << "TreeFactory: Reusing existing TreeType: " << name << "\\n";
        }
        return treeTypes[key];
    }
};

std::unordered_map<std::string, TreeType*> TreeFactory::treeTypes;

class Tree {
private:
    int x, y;
    TreeType* type;
public:
    Tree(int x, int y, TreeType* t) : x(x), y(y), type(t) {}
    
    void draw(const std::string& canvas) const {
        type->draw(canvas, x, y);
    }
};

int main() {
    TreeType* type1 = TreeFactory::getTreeType("Oak", "Green", "Rough");
    Tree tree1(10, 20, type1);
    tree1.draw("Canvas");

    TreeType* type2 = TreeFactory::getTreeType("Oak", "Green", "Rough");
    Tree tree2(30, 40, type2);
    tree2.draw("Canvas");
    return 0;
}`,
    go: `package main

import "fmt"

type TreeType struct {
	name    string
	color   string
	texture string
}

func (t *TreeType) Draw(canvas string, x, y int) {
	fmt.Printf("Drawing [%s] tree at (%d, %d) with color %s\\n", t.name, x, y, t.color)
}

type TreeFactory struct {
	treeTypes map[string]*TreeType
}

var factory = &TreeFactory{treeTypes: make(map[string]*TreeType)}

func GetTreeType(name, color, texture string) *TreeType {
	key := name + "_" + color + "_" + texture
	if t, exists := factory.treeTypes[key]; exists {
		fmt.Printf("TreeFactory: Reusing existing TreeType: %s\\n", name)
		return t
	}
	fmt.Printf("TreeFactory: Creating new TreeType: %s\\n", name)
	newType := &TreeType{name, color, texture}
	factory.treeTypes[key] = newType
	return newType
}

type Tree struct {
	x, y int
	t    *TreeType
}

func (t *Tree) Draw(canvas string) {
	t.t.Draw(canvas, t.x, t.y)
}

func main() {
	type1 := GetTreeType("Oak", "Green", "Rough")
	tree1 := &Tree{x: 10, y: 20, t: type1}
	tree1.Draw("Canvas")

	type2 := GetTreeType("Oak", "Green", "Rough")
	tree2 := &Tree{x: 30, y: 40, t: type2}
	tree2.Draw("Canvas")
}`,
  },
};
