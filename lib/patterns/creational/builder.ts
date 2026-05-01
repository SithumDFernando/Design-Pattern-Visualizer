import type { PatternDefinition } from '../types';

export const builderPattern: PatternDefinition = {
  metadata: {
    id: 'builder',
    name: 'Builder',
    type: 'creational',
    difficulty: 2,
    intent: 'Separate the construction of a complex object from its representation so that the same construction process can create different representations.',
    relatedPatterns: ['factory', 'abstract-factory', 'singleton', 'composite'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'director',
        label: 'Director',
        role: 'client',
        methods: ['+ construct()'],
        x: 40,
        y: 80,
      },
      {
        id: 'builder_interface',
        label: 'Builder',
        role: 'interface',
        methods: ['+ reset()', '+ select()', '+ where()', '+ limit()', '+ getResult()'],
        x: 280,
        y: 80,
      },
      {
        id: 'concrete_builder',
        label: 'SQLQueryBuilder',
        role: 'concrete',
        fields: ['- query: Query'],
        methods: ['+ reset()', '+ select()', '+ where()', '+ limit()', '+ getResult(): Query'],
        x: 280,
        y: 260,
      },
      {
        id: 'product',
        label: 'Query',
        role: 'concrete',
        fields: ['+ type', '+ table', '+ conditions', '+ limitCount'],
        methods: [],
        x: 520,
        y: 260,
      },
    ],
    edges: [
      {
        id: 'director_builder',
        from: 'director',
        to: 'builder_interface',
        type: 'uses',
      },
      {
        id: 'implements',
        from: 'concrete_builder',
        to: 'builder_interface',
        type: 'implements',
      },
      {
        id: 'creates',
        from: 'concrete_builder',
        to: 'product',
        type: 'creates',
      },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'director', label: 'Director', role: 'Client/Director' },
      { id: 'builder', label: 'SQLQueryBuilder', role: 'Builder' },
      { id: 'product', label: 'Query', role: 'Product' },
    ],
    steps: [
      {
        id: '1',
        from: 'director',
        to: 'builder',
        message: 'reset()',
        explanation: 'Director initializes the builder to start a fresh query object.',
        highlightNodes: ['director', 'builder_interface', 'concrete_builder'],
        codeHighlight: { language: 'typescript', startLine: 35, endLine: 38 },
      },
      {
        id: '2',
        from: 'builder',
        to: 'product',
        message: 'new Query()',
        explanation: 'Builder creates an empty Query object internally.',
        highlightNodes: ['concrete_builder', 'product'],
        codeHighlight: { language: 'typescript', startLine: 2, endLine: 6 },
      },
      {
        id: '3',
        from: 'director',
        to: 'builder',
        message: 'select("users", ["id", "name"])',
        explanation: 'Director instructs the builder to set the SELECT clause.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: { language: 'typescript', startLine: 40, endLine: 43 },
      },
      {
        id: '4',
        from: 'director',
        to: 'builder',
        message: 'where("age > 18")',
        explanation: 'Director instructs the builder to add a WHERE condition.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: { language: 'typescript', startLine: 46, endLine: 49 },
      },
      {
        id: '5',
        from: 'director',
        to: 'builder',
        message: 'limit(10)',
        explanation: 'Director instructs the builder to add a LIMIT clause.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: { language: 'typescript', startLine: 51, endLine: 54 },
      },
      {
        id: '6',
        from: 'director',
        to: 'builder',
        message: 'getResult()',
        explanation: 'Director requests the final assembled query object from the builder.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: { language: 'typescript', startLine: 56, endLine: 60 },
      },
      {
        id: '7',
        from: 'builder',
        to: 'director',
        message: 'return Query',
        explanation: 'The fully constructed Query object is returned to the Director/Client.',
        highlightNodes: ['director', 'product'],
        codeHighlight: { language: 'typescript', startLine: 56, endLine: 60 },
      },
    ],
  },

  codeExamples: {
    typescript: `// The Product class representing the complex object being built.
class Query {
  public table: string = '';
  public fields: string[] = [];
  public conditions: string[] = [];
  public limitCount: number | null = null;

  public getSQL(): string {
    const select = this.fields.length > 0 ? this.fields.join(', ') : '*';
    let sql = \`SELECT \${select} FROM \${this.table}\`;
    if (this.conditions.length > 0) {
      sql += \` WHERE \${this.conditions.join(' AND ')}\`;
    }
    if (this.limitCount !== null) {
      sql += \` LIMIT \${this.limitCount}\`;
    }
    return sql + ';';
  }
}

// The Builder interface specifies methods for creating the different parts of the Product objects.
interface QueryBuilder {
  reset(): this;
  select(table: string, fields?: string[]): this;
  where(condition: string): this;
  limit(count: number): this;
  getResult(): Query;
}

// Concrete Builders implement the builder interface and provide specific implementations of the building steps.
// You could have a PostgresQueryBuilder, MongoQueryBuilder, etc.
class SQLQueryBuilder implements QueryBuilder {
  private query!: Query;

  constructor() {
    this.reset();
  }

  public reset(): this {
    this.query = new Query();
    return this; // Return 'this' to allow method chaining
  }

  public select(table: string, fields: string[] = []): this {
    this.query.table = table;
    this.query.fields = fields;
    return this;
  }

  public where(condition: string): this {
    this.query.conditions.push(condition);
    return this;
  }

  public limit(count: number): this {
    this.query.limitCount = count;
    return this;
  }

  public getResult(): Query {
    const result = this.query;
    this.reset(); // Reset builder for the next query
    return result;
  }
}

// Director (Optional) - Encapsulates complex, reusable construction routines.
class QueryDirector {
  public buildActiveUsersQuery(builder: QueryBuilder): Query {
    return builder
      .select('users', ['id', 'username', 'email'])
      .where('status = "active"')
      .where('deleted_at IS NULL')
      .getResult();
  }
}

// Client Code
console.log("--- Client acting as its own Director (Method Chaining) ---");
const builder = new SQLQueryBuilder();
const customQuery = builder
  .select('products', ['name', 'price'])
  .where('price > 100')
  .where('stock > 0')
  .limit(5)
  .getResult();
console.log(customQuery.getSQL());

console.log("\\n--- Using a Director to build a standard preset query ---");
const director = new QueryDirector();
const activeUsersQuery = director.buildActiveUsersQuery(builder);
console.log(activeUsersQuery.getSQL());
`,
  },
};
