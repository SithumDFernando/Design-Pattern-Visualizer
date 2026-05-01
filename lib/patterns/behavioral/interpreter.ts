import type { PatternDefinition } from '../types';

export const interpreterPattern: PatternDefinition = {
  metadata: {
    id: 'interpreter',
    name: 'Interpreter',
    type: 'behavioral',
    difficulty: 3,
    intent: 'Given a language, define a representation for its grammar along with an interpreter that uses the representation to interpret sentences in the language.',
    relatedPatterns: ['composite', 'iterator', 'visitor'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'client',
        label: 'Client',
        role: 'client',
        methods: [],
        x: 40,
        y: 40,
      },
      {
        id: 'context',
        label: 'Context',
        role: 'concrete',
        fields: ['- variables'],
        methods: ['+ lookup()', '+ assign()'],
        x: 40,
        y: 180,
      },
      {
        id: 'expression',
        label: 'AbstractExpression',
        role: 'interface',
        methods: ['+ interpret(context)'],
        x: 280,
        y: 40,
      },
      {
        id: 'terminal',
        label: 'TerminalExpression',
        role: 'concrete',
        methods: ['+ interpret(context)'],
        x: 140,
        y: 200,
      },
      {
        id: 'non-terminal',
        label: 'NonterminalExpression',
        role: 'concrete',
        fields: ['- left: Expression', '- right: Expression'],
        methods: ['+ interpret(context)'],
        x: 420,
        y: 200,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'context', type: 'uses' },
      { id: 'use2', from: 'client', to: 'expression', type: 'uses' },
      { id: 'impl1', from: 'terminal', to: 'expression', type: 'implements' },
      { id: 'impl2', from: 'non-terminal', to: 'expression', type: 'implements' },
      { id: 'agg', from: 'non-terminal', to: 'expression', type: 'association', label: 'children' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'context', label: 'Context', role: 'State' },
      { id: 'add', label: 'AddExpr', role: 'Non-terminal' },
      { id: 'var', label: 'VarExpr', role: 'Terminal' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'add',
        message: 'interpret(context)',
        explanation: 'Client initiates interpretation by calling interpret() on the root expression of the AST.',
        highlightNodes: ['client', 'non-terminal'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":15,"endLine":17},"java":{"startLine":28,"endLine":30},"cpp":{"startLine":28,"endLine":30},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '2',
        from: 'add',
        to: 'var',
        message: 'interpret(context)',
        explanation: 'The AddExpression delegates interpretation to its left child (VarExpression).',
        highlightNodes: ['non-terminal', 'terminal'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":38,"endLine":39},"java":{"startLine":28,"endLine":30},"cpp":{"startLine":28,"endLine":30},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '3',
        from: 'var',
        to: 'context',
        message: 'getVariable("x")',
        explanation: 'VarExpression looks up its value in the shared Context.',
        highlightNodes: ['terminal', 'context'],
        codeHighlight: {"typescript":{"startLine":36,"endLine":38},"python":{"startLine":25,"endLine":30},"java":{"startLine":41,"endLine":43},"cpp":{"startLine":38,"endLine":40},"go":{"startLine":29,"endLine":31}}
      },
      {
        id: '4',
        from: 'context',
        to: 'var',
        message: 'return 10',
        explanation: 'Context returns the value mapped to variable "x".',
        highlightNodes: ['context'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":10,"endLine":11},"java":{"startLine":28,"endLine":30},"cpp":{"startLine":28,"endLine":30},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '5',
        from: 'var',
        to: 'add',
        message: 'return 10',
        explanation: 'VarExpression returns the resolved integer back up the AST to the AddExpression.',
        highlightNodes: ['terminal', 'non-terminal'],
        codeHighlight: {"typescript":{"startLine":1,"endLine":1},"python":{"startLine":38,"endLine":39},"java":{"startLine":28,"endLine":30},"cpp":{"startLine":28,"endLine":30},"go":{"startLine":1,"endLine":2}}
      },
      {
        id: '6',
        from: 'add',
        to: 'client',
        message: 'return combined result',
        explanation: 'AddExpression evaluates its right branch, sums the results, and returns the final value to the Client.',
        highlightNodes: ['non-terminal', 'client'],
        codeHighlight: {"typescript":{"startLine":0,"endLine":0},"python":{"startLine":15,"endLine":17},"java":{"startLine":28,"endLine":30},"cpp":{"startLine":0,"endLine":0},"go":{"startLine":0,"endLine":0}}
      },
    ],
  },
  codeExamples: {
    typescript: `class Context {
  private variables: Record<string, number> = {};

  public setVariable(name: string, value: number): void {
    this.variables[name] = value;
  }

  public getVariable(name: string): number {
    return this.variables[name] || 0;
  }
}

interface Expression {
  interpret(context: Context): number;
}

class NumberExpression implements Expression {
  private number: number;

  constructor(number: number) {
    this.number = number;
  }

  public interpret(context: Context): number {
    return this.number;
  }
}

class VariableExpression implements Expression {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  public interpret(context: Context): number {
    return context.getVariable(this.name);
  }
}

class AddExpression implements Expression {
  private left: Expression;
  private right: Expression;

  constructor(left: Expression, right: Expression) {
    this.left = left;
    this.right = right;
  }

  public interpret(context: Context): number {
    return this.left.interpret(context) + this.right.interpret(context);
  }
}

function clientCode() {
  const context = new Context();
  context.setVariable("x", 10);
  context.setVariable("y", 20);

  // AST for: x + (y + 5)
  const expression = new AddExpression(
    new VariableExpression("x"),
    new AddExpression(
      new VariableExpression("y"),
      new NumberExpression(5)
    )
  );

  const result = expression.interpret(context);
  console.log(\`Result: \${result}\`);
}
clientCode();`,
    python: `from abc import ABC, abstractmethod

class Context:
    def __init__(self) -> None:
        self._variables = {}

    def set_variable(self, name: str, value: int) -> None:
        self._variables[name] = value

    def get_variable(self, name: str) -> int:
        return self._variables.get(name, 0)

class Expression(ABC):
    @abstractmethod
    def interpret(self, context: Context) -> int:
        pass

class NumberExpression(Expression):
    def __init__(self, number: int) -> None:
        self._number = number

    def interpret(self, context: Context) -> int:
        return self._number

class VariableExpression(Expression):
    def __init__(self, name: str) -> None:
        self._name = name

    def interpret(self, context: Context) -> int:
        return context.get_variable(self._name)

class AddExpression(Expression):
    def __init__(self, left: Expression, right: Expression) -> None:
        self._left = left
        self._right = right

    def interpret(self, context: Context) -> int:
        return self._left.interpret(context) + self._right.interpret(context)

def client_code():
    context = Context()
    context.set_variable("x", 10)
    context.set_variable("y", 20)

    # AST for: x + (y + 5)
    expression = AddExpression(
        VariableExpression("x"),
        AddExpression(
            VariableExpression("y"),
            NumberExpression(5)
        )
    )

    result = expression.interpret(context)
    print(f"Result: {result}")

if __name__ == "__main__":
    client_code()`,
    java: `import java.util.HashMap;
import java.util.Map;

class Context {
    private Map<String, Integer> variables = new HashMap<>();

    public void setVariable(String name, int value) {
        variables.put(name, value);
    }

    public int getVariable(String name) {
        return variables.getOrDefault(name, 0);
    }
}

interface Expression {
    int interpret(Context context);
}

class NumberExpression implements Expression {
    private int number;

    public NumberExpression(int number) {
        this.number = number;
    }

    @Override
    public int interpret(Context context) {
        return number;
    }
}

class VariableExpression implements Expression {
    private String name;

    public VariableExpression(String name) {
        this.name = name;
    }

    @Override
    public int interpret(Context context) {
        return context.getVariable(name);
    }
}

class AddExpression implements Expression {
    private Expression left;
    private Expression right;

    public AddExpression(Expression left, Expression right) {
        this.left = left;
        this.right = right;
    }

    @Override
    public int interpret(Context context) {
        return left.interpret(context) + right.interpret(context);
    }
}

public class Main {
    public static void main(String[] args) {
        Context context = new Context();
        context.setVariable("x", 10);
        context.setVariable("y", 20);

        // AST for: x + (y + 5)
        Expression expression = new AddExpression(
            new VariableExpression("x"),
            new AddExpression(
                new VariableExpression("y"),
                new NumberExpression(5)
            )
        );

        int result = expression.interpret(context);
        System.out.println("Result: " + result);
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <unordered_map>

class Context {
private:
    std::unordered_map<std::string, int> variables;
public:
    void setVariable(const std::string& name, int value) {
        variables[name] = value;
    }
    int getVariable(const std::string& name) {
        return variables.count(name) ? variables[name] : 0;
    }
};

class Expression {
public:
    virtual ~Expression() {}
    virtual int interpret(Context& context) = 0;
};

class NumberExpression : public Expression {
private:
    int number;
public:
    NumberExpression(int number) : number(number) {}
    int interpret(Context& context) override {
        return number;
    }
};

class VariableExpression : public Expression {
private:
    std::string name;
public:
    VariableExpression(const std::string& name) : name(name) {}
    int interpret(Context& context) override {
        return context.getVariable(name);
    }
};

class AddExpression : public Expression {
private:
    Expression* left;
    Expression* right;
public:
    AddExpression(Expression* left, Expression* right) : left(left), right(right) {}
    ~AddExpression() {
        delete left;
        delete right;
    }
    int interpret(Context& context) override {
        return left->interpret(context) + right->interpret(context);
    }
};

int main() {
    Context context;
    context.setVariable("x", 10);
    context.setVariable("y", 20);

    // AST for: x + (y + 5)
    Expression* expression = new AddExpression(
        new VariableExpression("x"),
        new AddExpression(
            new VariableExpression("y"),
            new NumberExpression(5)
        )
    );

    int result = expression->interpret(context);
    std::cout << "Result: " << result << "\\n";

    delete expression;
    return 0;
}`,
    go: `package main

import "fmt"

type Context struct {
	variables map[string]int
}

func NewContext() *Context {
	return &Context{variables: make(map[string]int)}
}

func (c *Context) SetVariable(name string, value int) {
	c.variables[name] = value
}

func (c *Context) GetVariable(name string) int {
	return c.variables[name]
}

type Expression interface {
	Interpret(context *Context) int
}

type NumberExpression struct {
	number int
}

func (n *NumberExpression) Interpret(context *Context) int {
	return n.number
}

type VariableExpression struct {
	name string
}

func (v *VariableExpression) Interpret(context *Context) int {
	return context.GetVariable(v.name)
}

type AddExpression struct {
	left  Expression
	right Expression
}

func (a *AddExpression) Interpret(context *Context) int {
	return a.left.Interpret(context) + a.right.Interpret(context)
}

func main() {
	context := NewContext()
	context.SetVariable("x", 10)
	context.SetVariable("y", 20)

	// AST for: x + (y + 5)
	expression := &AddExpression{
		left: &VariableExpression{name: "x"},
		right: &AddExpression{
			left:  &VariableExpression{name: "y"},
			right: &NumberExpression{number: 5},
		},
	}

	result := expression.Interpret(context)
	fmt.Printf("Result: %d\\n", result)
}`,
  },
};
