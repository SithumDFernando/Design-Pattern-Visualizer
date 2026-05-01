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
        codeHighlight: {
          typescript: { startLine: 39, endLine: 42 },
          python: { startLine: 21, endLine: 23 },
          java: { startLine: 30, endLine: 33 },
          cpp: { startLine: 37, endLine: 40 },
          go: { startLine: 43, endLine: 46 }
        },
      },
      {
        id: '2',
        from: 'builder',
        to: 'product',
        message: 'new Query()',
        explanation: 'Builder creates an empty Query object internally.',
        highlightNodes: ['concrete_builder', 'product'],
        codeHighlight: {
          typescript: { startLine: 2, endLine: 6 },
          python: { startLine: 1, endLine: 6 },
          java: { startLine: 4, endLine: 8 },
          cpp: { startLine: 5, endLine: 10 },
          go: { startLine: 8, endLine: 13 }
        },
      },
      {
        id: '3',
        from: 'director',
        to: 'builder',
        message: 'select("users", ["id", "name"])',
        explanation: 'Director instructs the builder to set the SELECT clause.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: {
          typescript: { startLine: 44, endLine: 48 },
          python: { startLine: 25, endLine: 28 },
          java: { startLine: 35, endLine: 39 },
          cpp: { startLine: 42, endLine: 46 },
          go: { startLine: 48, endLine: 52 }
        },
      },
      {
        id: '4',
        from: 'director',
        to: 'builder',
        message: 'where("age > 18")',
        explanation: 'Director instructs the builder to add a WHERE condition.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: {
          typescript: { startLine: 50, endLine: 53 },
          python: { startLine: 30, endLine: 32 },
          java: { startLine: 41, endLine: 44 },
          cpp: { startLine: 48, endLine: 51 },
          go: { startLine: 54, endLine: 57 }
        },
      },
      {
        id: '5',
        from: 'director',
        to: 'builder',
        message: 'limit(10)',
        explanation: 'Director instructs the builder to add a LIMIT clause.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: {
          typescript: { startLine: 55, endLine: 58 },
          python: { startLine: 34, endLine: 36 },
          java: { startLine: 46, endLine: 49 },
          cpp: { startLine: 53, endLine: 56 },
          go: { startLine: 59, endLine: 62 }
        },
      },
      {
        id: '6',
        from: 'director',
        to: 'builder',
        message: 'getResult()',
        explanation: 'Director requests the final assembled query object from the builder.',
        highlightNodes: ['director', 'concrete_builder'],
        codeHighlight: {
          typescript: { startLine: 60, endLine: 64 },
          python: { startLine: 38, endLine: 41 },
          java: { startLine: 51, endLine: 55 },
          cpp: { startLine: 58, endLine: 62 },
          go: { startLine: 64, endLine: 68 }
        },
      },
      {
        id: '7',
        from: 'builder',
        to: 'director',
        message: 'return Query',
        explanation: 'The fully constructed Query object is returned to the Director/Client.',
        highlightNodes: ['director', 'product'],
        codeHighlight: {
          typescript: { startLine: 60, endLine: 64 },
          python: { startLine: 38, endLine: 41 },
          java: { startLine: 51, endLine: 55 },
          cpp: { startLine: 58, endLine: 62 },
          go: { startLine: 64, endLine: 68 }
        },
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
    python: `class Query:
    def __init__(self):
        self.table = ''
        self.fields = []
        self.conditions = []
        self.limit_count = None

    def get_sql(self) -> str:
        select = ', '.join(self.fields) if self.fields else '*'
        sql = f"SELECT {select} FROM {self.table}"
        if self.conditions:
            sql += f" WHERE {' AND '.join(self.conditions)}"
        if self.limit_count:
            sql += f" LIMIT {self.limit_count}"
        return sql + ';'

class SQLQueryBuilder:
    def __init__(self):
        self.reset()

    def reset(self):
        self.query = Query()
        return self

    def select(self, table: str, fields=None):
        self.query.table = table
        self.query.fields = fields or []
        return self

    def where(self, condition: str):
        self.query.conditions.append(condition)
        return self

    def limit(self, count: int):
        self.query.limit_count = count
        return self

    def get_result(self) -> Query:
        result = self.query
        self.reset()
        return result

# Client Code
builder = SQLQueryBuilder()
query = builder.select('products', ['name', 'price']) \\
               .where('price > 100') \\
               .limit(5) \\
               .get_result()
print(query.get_sql())`,
    java: `import java.util.ArrayList;
import java.util.List;

class Query {
    public String table = "";
    public List<String> fields = new ArrayList<>();
    public List<String> conditions = new ArrayList<>();
    public Integer limitCount = null;

    public String getSQL() {
        String select = fields.isEmpty() ? "*" : String.join(", ", fields);
        StringBuilder sql = new StringBuilder("SELECT " + select + " FROM " + table);
        if (!conditions.isEmpty()) {
            sql.append(" WHERE ").append(String.join(" AND ", conditions));
        }
        if (limitCount != null) {
            sql.append(" LIMIT ").append(limitCount);
        }
        return sql.toString() + ";";
    }
}

class SQLQueryBuilder {
    private Query query;

    public SQLQueryBuilder() {
        this.reset();
    }

    public SQLQueryBuilder reset() {
        this.query = new Query();
        return this;
    }

    public SQLQueryBuilder select(String table, List<String> fields) {
        this.query.table = table;
        this.query.fields = fields != null ? fields : new ArrayList<>();
        return this;
    }

    public SQLQueryBuilder where(String condition) {
        this.query.conditions.add(condition);
        return this;
    }

    public SQLQueryBuilder limit(int count) {
        this.query.limitCount = count;
        return this;
    }

    public Query getResult() {
        Query result = this.query;
        this.reset();
        return result;
    }
}

public class Main {
    public static void main(String[] args) {
        SQLQueryBuilder builder = new SQLQueryBuilder();
        Query query = builder.select("products", List.of("name", "price"))
                             .where("price > 100")
                             .limit(5)
                             .getResult();
        System.out.println(query.getSQL());
    }
}`,
    cpp: `#include <iostream>
#include <vector>
#include <string>

class Query {
public:
    std::string table;
    std::vector<std::string> fields;
    std::vector<std::string> conditions;
    int limitCount = -1;

    std::string getSQL() {
        std::string select = fields.empty() ? "*" : fields[0];
        for (size_t i = 1; i < fields.size(); ++i) select += ", " + fields[i];
        
        std::string sql = "SELECT " + select + " FROM " + table;
        
        if (!conditions.empty()) {
            sql += " WHERE " + conditions[0];
            for (size_t i = 1; i < conditions.size(); ++i) sql += " AND " + conditions[i];
        }
        
        if (limitCount != -1) {
            sql += " LIMIT " + std::to_string(limitCount);
        }
        return sql + ";";
    }
};

class SQLQueryBuilder {
private:
    Query* query;
public:
    SQLQueryBuilder() { reset(); }
    ~SQLQueryBuilder() { delete query; }

    SQLQueryBuilder* reset() {
        query = new Query();
        return this;
    }

    SQLQueryBuilder* select(const std::string& table, const std::vector<std::string>& fields) {
        query->table = table;
        query->fields = fields;
        return this;
    }

    SQLQueryBuilder* where(const std::string& condition) {
        query->conditions.push_back(condition);
        return this;
    }

    SQLQueryBuilder* limit(int count) {
        query->limitCount = count;
        return this;
    }

    Query getResult() {
        Query result = *query;
        reset();
        return result;
    }
};

int main() {
    SQLQueryBuilder builder;
    Query q = builder.select("products", {"name", "price"})
                    ->where("price > 100")
                    ->limit(5)
                    ->getResult();
    std::cout << q.getSQL() << "\\n";
}`,
    go: `package main

import (
	"fmt"
	"strings"
)

type Query struct {
	table      string
	fields     []string
	conditions []string
	limitCount int
}

func (q *Query) GetSQL() string {
	selectClause := "*"
	if len(q.fields) > 0 {
		selectClause = strings.Join(q.fields, ", ")
	}
	sql := fmt.Sprintf("SELECT %s FROM %s", selectClause, q.table)

	if len(q.conditions) > 0 {
		sql += " WHERE " + strings.Join(q.conditions, " AND ")
	}

	if q.limitCount > 0 {
		sql += fmt.Sprintf(" LIMIT %d", q.limitCount)
	}

	return sql + ";"
}

type SQLQueryBuilder struct {
	query *Query
}

func NewSQLQueryBuilder() *SQLQueryBuilder {
	b := &SQLQueryBuilder{}
	b.Reset()
	return b
}

func (b *SQLQueryBuilder) Reset() *SQLQueryBuilder {
	b.query = &Query{}
	return b
}

func (b *SQLQueryBuilder) Select(table string, fields []string) *SQLQueryBuilder {
	b.query.table = table
	b.query.fields = fields
	return b
}

func (b *SQLQueryBuilder) Where(condition string) *SQLQueryBuilder {
	b.query.conditions = append(b.query.conditions, condition)
	return b
}

func (b *SQLQueryBuilder) Limit(count int) *SQLQueryBuilder {
	b.query.limitCount = count
	return b
}

func (b *SQLQueryBuilder) GetResult() Query {
	res := *b.query
	b.Reset()
	return res
}

func main() {
	builder := NewSQLQueryBuilder()
	query := builder.Select("products", []string{"name", "price"}).
		Where("price > 100").
		Limit(5).
		GetResult()

	fmt.Println(query.GetSQL())
}
`
  },
};
