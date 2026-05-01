import type { PatternDefinition } from '../types';

export const singletonPattern: PatternDefinition = {
  metadata: {
    id: 'singleton',
    name: 'Singleton',
    type: 'creational',
    difficulty: 1,
    intent: 'Ensure a class only has one instance, and provide a global point of access to it.',
    relatedPatterns: ['factory', 'abstract-factory', 'builder', 'facade'],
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
        id: 'singleton',
        label: 'DatabaseConnection',
        role: 'concrete',
        fields: ['- instance: DatabaseConnection', '- connectionString: string'],
        methods: ['+ getInstance(): DatabaseConnection', '+ query(sql: string): Result'],
        x: 280,
        y: 80,
      },
    ],
    edges: [
      {
        id: 'uses',
        from: 'client',
        to: 'singleton',
        type: 'uses',
        label: 'calls getInstance()',
      },
      {
        id: 'self',
        from: 'singleton',
        to: 'singleton',
        type: 'association',
        label: 'holds instance',
      },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'clientA', label: 'Client A', role: 'Client' },
      { id: 'clientB', label: 'Client B', role: 'Client' },
      { id: 'singleton', label: 'DatabaseConnection', role: 'Singleton' },
    ],
    steps: [
      {
        id: '1',
        from: 'clientA',
        to: 'singleton',
        message: 'getInstance()',
        explanation: 'Client A requests the database connection instance for the first time.',
        highlightNodes: ['client', 'singleton'],
        codeHighlight: {
          typescript: { startLine: 17, endLine: 22 },
          python: { startLine: 6, endLine: 11 },
          java: { startLine: 12, endLine: 17 },
          cpp: { startLine: 19, endLine: 24 },
          go: { startLine: 16, endLine: 23 }
        },
      },
      {
        id: '2',
        from: 'singleton',
        to: 'singleton',
        message: 'new DatabaseConnection()',
        explanation: 'The Singleton detects no instance exists, so it creates one privately.',
        highlightNodes: ['singleton'],
        codeHighlight: {
          typescript: { startLine: 8, endLine: 12 },
          python: { startLine: 6, endLine: 10 },
          java: { startLine: 7, endLine: 10 },
          cpp: { startLine: 10, endLine: 13 },
          go: { startLine: 17, endLine: 21 }
        },
      },
      {
        id: '3',
        from: 'clientB',
        to: 'singleton',
        message: 'getInstance()',
        explanation: 'Later, Client B requests the database connection instance.',
        highlightNodes: ['client', 'singleton'],
        codeHighlight: {
          typescript: { startLine: 17, endLine: 22 },
          python: { startLine: 6, endLine: 11 },
          java: { startLine: 12, endLine: 17 },
          cpp: { startLine: 19, endLine: 24 },
          go: { startLine: 16, endLine: 23 }
        },
      },
      {
        id: '4',
        from: 'singleton',
        to: 'clientB',
        message: 'return existing instance',
        explanation: 'The Singleton returns the exact same instance that was created for Client A. No new connection is made.',
        highlightNodes: ['singleton'],
        codeHighlight: {
          typescript: { startLine: 17, endLine: 22 },
          python: { startLine: 6, endLine: 11 },
          java: { startLine: 12, endLine: 17 },
          cpp: { startLine: 19, endLine: 24 },
          go: { startLine: 16, endLine: 23 }
        },
      },
      {
        id: '5',
        from: 'clientB',
        to: 'singleton',
        message: 'query("SELECT * FROM users")',
        explanation: 'Client B uses the shared connection to execute a query.',
        highlightNodes: ['client', 'singleton'],
        codeHighlight: {
          typescript: { startLine: 26, endLine: 28 },
          python: { startLine: 13, endLine: 14 },
          java: { startLine: 19, endLine: 21 },
          cpp: { startLine: 26, endLine: 28 },
          go: { startLine: 25, endLine: 27 }
        },
      },
    ],
  },

  codeExamples: {
    typescript: `// The Singleton class defines the \`getInstance\` method that lets clients access the unique singleton instance.
class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connectionId: number;

  // The Singleton's constructor should always be private to prevent direct
  // construction calls with the \`new\` operator.
  private constructor() {
    // Simulate expensive initialization (e.g., connecting to a database)
    this.connectionId = Math.floor(Math.random() * 10000);
    console.log(\`[DB] Initializing new database connection #\${this.connectionId}...\`);
  }

  // The static method that controls the access to the singleton instance.
  // This implementation let you subclass the Singleton class while keeping
  // just one instance of each subclass around.
  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  // Finally, any singleton should define some business logic, which can be
  // executed on its instance.
  public query(sql: string): void {
    console.log(\`[DB Connection #\${this.connectionId}] Executing query: \${sql}\`);
  }
}

// Client code
function clientCode() {
  console.log("Client A requests a connection...");
  const connectionA = DatabaseConnection.getInstance();
  connectionA.query("SELECT * FROM users");

  console.log("\\nClient B requests a connection...");
  const connectionB = DatabaseConnection.getInstance();
  connectionB.query("SELECT * FROM orders");

  console.log("\\nAre they the exact same connection object?");
  if (connectionA === connectionB) {
    console.log("Yes, both variables contain the same instance.");
  } else {
    console.log("No, variables contain different instances. (This shouldn't happen)");
  }
}

clientCode();
`,
    python: `import random

class DatabaseConnection:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            print("[DB] Initializing new database connection...")
            cls._instance = super(DatabaseConnection, cls).__new__(cls)
            cls._instance.connection_id = random.randint(1000, 9999)
        return cls._instance

    def query(self, sql: str):
        print(f"[DB Connection #{self.connection_id}] Executing query: {sql}")

def client_code():
    print("Client A requests a connection...")
    conn1 = DatabaseConnection()
    conn1.query("SELECT * FROM users")
    
    print("\\nClient B requests a connection...")
    conn2 = DatabaseConnection()
    conn2.query("SELECT * FROM orders")
    
    if conn1 is conn2:
        print("Yes, both variables contain the same instance.")`,
    java: `import java.util.Random;

class DatabaseConnection {
    private static DatabaseConnection instance;
    private int connectionId;

    private DatabaseConnection() {
        connectionId = new Random().nextInt(10000);
        System.out.println("[DB] Initializing new database connection #" + connectionId + "...");
    }

    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }

    public void query(String sql) {
        System.out.println("[DB Connection #" + connectionId + "] Executing query: " + sql);
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("Client A requests a connection...");
        DatabaseConnection conn1 = DatabaseConnection.getInstance();
        conn1.query("SELECT * FROM users");

        System.out.println("\\nClient B requests a connection...");
        DatabaseConnection conn2 = DatabaseConnection.getInstance();
        conn2.query("SELECT * FROM orders");

        if (conn1 == conn2) {
            System.out.println("Yes, both variables contain the same instance.");
        }
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <cstdlib>

class DatabaseConnection {
private:
    static DatabaseConnection* instance;
    int connectionId;

    DatabaseConnection() {
        connectionId = rand() % 10000;
        std::cout << "[DB] Initializing new database connection #" << connectionId << "...\\n";
    }

public:
    DatabaseConnection(const DatabaseConnection&) = delete;
    DatabaseConnection& operator=(const DatabaseConnection&) = delete;

    static DatabaseConnection* getInstance() {
        if (instance == nullptr) {
            instance = new DatabaseConnection();
        }
        return instance;
    }

    void query(const std::string& sql) {
        std::cout << "[DB Connection #" << connectionId << "] Executing query: " << sql << "\\n";
    }
};

DatabaseConnection* DatabaseConnection::instance = nullptr;

int main() {
    std::cout << "Client A requests a connection...\\n";
    DatabaseConnection* conn1 = DatabaseConnection::getInstance();
    conn1->query("SELECT * FROM users");

    std::cout << "\\nClient B requests a connection...\\n";
    DatabaseConnection* conn2 = DatabaseConnection::getInstance();
    conn2->query("SELECT * FROM orders");

    if (conn1 == conn2) {
        std::cout << "Yes, both variables contain the same instance.\\n";
    }
}`,
    go: `package main

import (
	"fmt"
	"math/rand"
	"sync"
)

type DatabaseConnection struct {
	connectionId int
}

var instance *DatabaseConnection
var once sync.Once

func GetInstance() *DatabaseConnection {
	once.Do(func() {
		id := rand.Intn(10000)
		fmt.Printf("[DB] Initializing new database connection #%d...\\n", id)
		instance = &DatabaseConnection{connectionId: id}
	})
	return instance
}

func (db *DatabaseConnection) Query(sql string) {
	fmt.Printf("[DB Connection #%d] Executing query: %s\\n", db.connectionId, sql)
}

func main() {
	fmt.Println("Client A requests a connection...")
	conn1 := GetInstance()
	conn1.Query("SELECT * FROM users")

	fmt.Println("\\nClient B requests a connection...")
	conn2 := GetInstance()
	conn2.Query("SELECT * FROM orders")

	if conn1 == conn2 {
		fmt.Println("Yes, both variables contain the same instance.")
	}
}
`
  },
};
