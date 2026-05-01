import type { PatternDefinition } from '../types';

export const adapterPattern: PatternDefinition = {
  metadata: {
    id: 'adapter',
    name: 'Adapter',
    type: 'structural',
    difficulty: 1,
    intent: 'Convert the interface of a class into another interface clients expect. Adapter lets classes work together that couldn\'t otherwise because of incompatible interfaces.',
    relatedPatterns: ['bridge', 'decorator', 'proxy', 'facade'],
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
        id: 'target',
        label: 'AnalyticsLibrary',
        role: 'interface',
        methods: ['+ analyze(jsonData: string)'],
        x: 280,
        y: 40,
      },
      {
        id: 'adapter',
        label: 'XMLToJSONAdapter',
        role: 'concrete',
        fields: ['- adaptee: LegacyXMLProvider'],
        methods: ['+ analyze(jsonData: string)'],
        x: 280,
        y: 200,
      },
      {
        id: 'adaptee',
        label: 'LegacyXMLProvider',
        role: 'concrete',
        methods: ['+ getXMLData(): string'],
        x: 520,
        y: 200,
      },
    ],
    edges: [
      { id: 'e1', from: 'client', to: 'target', type: 'uses' },
      { id: 'e2', from: 'adapter', to: 'target', type: 'implements' },
      { id: 'e3', from: 'adapter', to: 'adaptee', type: 'association', label: 'translates to' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'App Client', role: 'Client' },
      { id: 'adapter', label: 'XMLToJSONAdapter', role: 'Adapter' },
      { id: 'adaptee', label: 'LegacyXMLProvider', role: 'Adaptee' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'adapter',
        message: 'analyze(emptyJson)',
        explanation: 'Client calls the standard interface method on the Adapter, expecting standard behavior.',
        highlightNodes: ['client', 'adapter'],
        codeHighlight: { language: 'typescript', startLine: 26, endLine: 36 },
      },
      {
        id: '2',
        from: 'adapter',
        to: 'adaptee',
        message: 'getXMLData()',
        explanation: 'The Adapter translates the request and calls the incompatible legacy method on the Adaptee.',
        highlightNodes: ['adapter', 'adaptee'],
        codeHighlight: { language: 'typescript', startLine: 13, endLine: 15 },
      },
      {
        id: '3',
        from: 'adaptee',
        to: 'adapter',
        message: 'returns <xml>data</xml>',
        explanation: 'The Legacy system returns data in its own specific format.',
        highlightNodes: ['adaptee', 'adapter'],
        codeHighlight: { language: 'typescript', startLine: 13, endLine: 15 },
      },
      {
        id: '4',
        from: 'adapter',
        to: 'adapter',
        message: 'convert XML -> JSON',
        explanation: 'The Adapter internally converts the XML payload into the JSON format expected by the Target interface.',
        highlightNodes: ['adapter'],
        codeHighlight: { language: 'typescript', startLine: 30, endLine: 32 },
      },
      {
        id: '5',
        from: 'adapter',
        to: 'client',
        message: 'returns JSON results',
        explanation: 'The Adapter successfully processes the request and returns the standardized result to the Client.',
        highlightNodes: ['adapter', 'client'],
        codeHighlight: { language: 'typescript', startLine: 34, endLine: 36 },
      },
    ],
  },
  codeExamples: {
    typescript: `// The Target defines the domain-specific interface used by the client code.
interface AnalyticsLibrary {
  analyze(jsonData: string): string;
}

// The Adaptee contains some useful behavior, but its interface is incompatible
// with the existing client code. The Adaptee needs some adaptation before the
// client code can use it.
class LegacyXMLProvider {
  public getXMLData(): string {
    return "<data><user>John Doe</user><action>login</action></data>";
  }
}

// The Adapter makes the Adaptee's interface compatible with the Target's interface.
class XMLToJSONAdapter implements AnalyticsLibrary {
  private adaptee: LegacyXMLProvider;

  constructor(adaptee: LegacyXMLProvider) {
    this.adaptee = adaptee;
  }

  public analyze(jsonData: string): string {
    // 1. Fetch the data from the incompatible legacy system
    const xmlData = this.adaptee.getXMLData();
    
    // 2. Convert the XML data to JSON (simulated here)
    console.log(\`Adapter: Converting XML to JSON => '\${xmlData}'\`);
    const convertedJson = \`{"user": "John Doe", "action": "login"}\`;
    
    // 3. Process the data according to the Target interface rules
    return \`Analytics result based on JSON: \${convertedJson}\`;
  }
}

// The client code supports all classes that follow the Target interface.
function clientCode(target: AnalyticsLibrary) {
  // The client code doesn't know it's working with an Adapter.
  // It just passes an empty string because the Adapter will fetch the real data.
  const result = target.analyze("{}");
  console.log(result);
}

console.log("Client: I can work fine with the Target objects:");
// Note: We'd normally pass real JSON data here if it wasn't an adapter pulling data
const standardLibrary = {
  analyze: (json: string) => \`Standard Result for: \${json}\`
};
clientCode(standardLibrary);
console.log("");

const adaptee = new LegacyXMLProvider();
console.log("Client: The Adaptee class has a weird interface. See, I don't understand it:");
console.log(\`Adaptee Output: \${adaptee.getXMLData()}\`);
console.log("");

console.log("Client: But I can work with it via the Adapter:");
const adapter = new XMLToJSONAdapter(adaptee);
clientCode(adapter);
`,
  },
};
