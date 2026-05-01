import type { PatternDefinition } from '../types';

export const factoryPattern: PatternDefinition = {
  metadata: {
    id: 'factory',
    name: 'Factory Method',
    type: 'creational',
    difficulty: 2,
    intent: 'Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.',
    relatedPatterns: ['abstract-factory', 'builder', 'prototype'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'creator',
        label: 'LogisticsApp (Creator)',
        role: 'abstract',
        methods: ['+ createTransport(): Transport', '+ planDelivery()'],
        x: 40,
        y: 40,
        width: 220,
      },
      {
        id: 'road_creator',
        label: 'RoadLogistics',
        role: 'concrete',
        methods: ['+ createTransport(): Transport'],
        x: 40,
        y: 200,
      },
      {
        id: 'sea_creator',
        label: 'SeaLogistics',
        role: 'concrete',
        methods: ['+ createTransport(): Transport'],
        x: 240,
        y: 200,
      },
      {
        id: 'product',
        label: 'Transport',
        role: 'interface',
        methods: ['+ deliver()'],
        x: 500,
        y: 40,
      },
      {
        id: 'road_product',
        label: 'Truck',
        role: 'concrete',
        methods: ['+ deliver()'],
        x: 460,
        y: 200,
      },
      {
        id: 'sea_product',
        label: 'Ship',
        role: 'concrete',
        methods: ['+ deliver()'],
        x: 640,
        y: 200,
      },
    ],
    edges: [
      {
        id: 'extends_road',
        from: 'road_creator',
        to: 'creator',
        type: 'extends',
      },
      {
        id: 'extends_sea',
        from: 'sea_creator',
        to: 'creator',
        type: 'extends',
      },
      {
        id: 'implements_truck',
        from: 'road_product',
        to: 'product',
        type: 'implements',
      },
      {
        id: 'implements_ship',
        from: 'sea_product',
        to: 'product',
        type: 'implements',
      },
      {
        id: 'creates_truck',
        from: 'road_creator',
        to: 'road_product',
        type: 'creates',
      },
      {
        id: 'creates_ship',
        from: 'sea_creator',
        to: 'sea_product',
        type: 'creates',
      },
      {
        id: 'uses_product',
        from: 'creator',
        to: 'product',
        type: 'uses',
        label: 'uses in planDelivery()',
      },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Client' },
      { id: 'logistics', label: 'SeaLogistics', role: 'Concrete Creator' },
      { id: 'ship', label: 'Ship', role: 'Concrete Product' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'logistics',
        message: 'planDelivery()',
        explanation: 'Client invokes the core business logic on the Logistics object.',
        highlightNodes: ['creator', 'sea_creator'],
        codeHighlight: { language: 'typescript', startLine: 27, endLine: 33 },
      },
      {
        id: '2',
        from: 'logistics',
        to: 'logistics',
        message: 'createTransport()',
        explanation: 'The abstract class calls the factory method, which is implemented by SeaLogistics.',
        highlightNodes: ['sea_creator'],
        codeHighlight: { language: 'typescript', startLine: 43, endLine: 45 },
      },
      {
        id: '3',
        from: 'logistics',
        to: 'ship',
        message: 'new Ship()',
        explanation: 'SeaLogistics instantiates a Ship object.',
        highlightNodes: ['sea_creator', 'sea_product'],
        codeHighlight: { language: 'typescript', startLine: 13, endLine: 16 },
      },
      {
        id: '4',
        from: 'logistics',
        to: 'ship',
        message: 'deliver()',
        explanation: 'The core business logic uses the Transport interface to perform the delivery, unaware it is specifically a Ship.',
        highlightNodes: ['creator', 'sea_product'],
        codeHighlight: { language: 'typescript', startLine: 13, endLine: 16 },
      },
      {
        id: '5',
        from: 'logistics',
        to: 'client',
        message: 'return success',
        explanation: 'The delivery planning completes successfully.',
        highlightNodes: ['creator'],
        codeHighlight: { language: 'typescript', startLine: 27, endLine: 33 },
      },
    ],
  },

  codeExamples: {
    typescript: `// The Product interface declares the operations that all concrete products must implement.
interface Transport {
  deliver(): string;
}

// Concrete Products provide various implementations of the Product interface.
class Truck implements Transport {
  public deliver(): string {
    return "Delivering cargo by land in a box over roads.";
  }
}

class Ship implements Transport {
  public deliver(): string {
    return "Delivering cargo by sea in a shipping container.";
  }
}

// The Creator class declares the factory method that is supposed to return an object
// of a Product class. The Creator's subclasses usually provide the implementation of this method.
abstract class LogisticsApp {
  // Note that the Creator may also provide some default implementation of the factory method.
  public abstract createTransport(): Transport;

  // Also note that, despite its name, the Creator's primary responsibility is NOT creating products.
  // Usually, it contains some core business logic that relies on Product objects, returned by the factory method.
  public planDelivery(): string {
    // Call the factory method to create a Product object.
    const transport = this.createTransport();
    
    // Now, use the product.
    return \`LogisticsApp: The delivery has been planned. Execution: \${transport.deliver()}\`;
  }
}

// Concrete Creators override the factory method in order to change the resulting product's type.
class RoadLogistics extends LogisticsApp {
  public createTransport(): Transport {
    return new Truck();
  }
}

class SeaLogistics extends LogisticsApp {
  public createTransport(): Transport {
    return new Ship();
  }
}

// The client code works with an instance of a concrete creator, albeit through its base interface.
// As long as the client keeps working with the creator via the base interface, you can pass it any creator's subclass.
function clientCode(creator: LogisticsApp) {
  console.log("Client: I'm not aware of the creator's class, but it still works.");
  console.log(creator.planDelivery());
}

console.log("App: Launched with RoadLogistics.");
clientCode(new RoadLogistics());
console.log("");

console.log("App: Launched with SeaLogistics.");
clientCode(new SeaLogistics());
`,
  },
};
