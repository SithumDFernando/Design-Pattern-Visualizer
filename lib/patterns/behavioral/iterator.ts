import type { PatternDefinition } from '../types';

export const iteratorPattern: PatternDefinition = {
  metadata: {
    id: 'iterator',
    name: 'Iterator',
    type: 'behavioral',
    difficulty: 2,
    intent: 'Lets you traverse elements of a collection without exposing its underlying representation (list, stack, tree, etc.).',
    relatedPatterns: ['composite', 'factory', 'visitor'],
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
        id: 'iterator',
        label: 'Iterator',
        role: 'interface',
        methods: ['+ getNext()', '+ hasMore(): bool'],
        x: 280,
        y: 40,
      },
      {
        id: 'collection',
        label: 'IterableCollection',
        role: 'interface',
        methods: ['+ createIterator()'],
        x: 280,
        y: 200,
      },
      {
        id: 'concrete-iter',
        label: 'ConcreteIterator',
        role: 'concrete',
        fields: ['- collection: Collection', '- iterationState: int'],
        methods: ['+ getNext()', '+ hasMore()'],
        x: 480,
        y: 40,
      },
      {
        id: 'concrete-coll',
        label: 'ConcreteCollection',
        role: 'concrete',
        methods: ['+ createIterator()'],
        x: 480,
        y: 200,
      },
    ],
    edges: [
      { id: 'use1', from: 'client', to: 'iterator', type: 'uses' },
      { id: 'use2', from: 'client', to: 'collection', type: 'uses' },
      { id: 'impl1', from: 'concrete-iter', to: 'iterator', type: 'implements' },
      { id: 'impl2', from: 'concrete-coll', to: 'collection', type: 'implements' },
      { id: 'creates', from: 'concrete-coll', to: 'concrete-iter', type: 'creates', label: 'creates' },
      { id: 'assoc', from: 'concrete-iter', to: 'concrete-coll', type: 'association' },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Main' },
      { id: 'coll', label: 'Collection', role: 'Iterable' },
      { id: 'iter', label: 'Iterator', role: 'Cursor' },
    ],
    steps: [
      {
        id: '1',
        from: 'client',
        to: 'coll',
        message: 'createIterator()',
        explanation: 'Client requests an iterator for the collection.',
        highlightNodes: ['client', 'concrete-coll'],
        codeHighlight: {"typescript":{"startLine":13,"endLine":50},"python":{"startLine":4,"endLine":20},"java":{"startLine":38,"endLine":64},"cpp":{"startLine":22,"endLine":31},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '2',
        from: 'coll',
        to: 'client',
        message: 'return new Iterator(this)',
        explanation: 'Collection instantiates a new Iterator, passing itself as a reference.',
        highlightNodes: ['concrete-coll', 'concrete-iter'],
        codeHighlight: {"typescript":{"startLine":67,"endLine":69},"python":{"startLine":28,"endLine":29},"java":{"startLine":29,"endLine":31},"cpp":{"startLine":34,"endLine":36},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '3',
        from: 'client',
        to: 'iter',
        message: 'hasMore()',
        explanation: 'Client loop asks the iterator if there are more elements.',
        highlightNodes: ['client', 'concrete-iter'],
        codeHighlight: {"typescript":{"startLine":44,"endLine":49},"python":{"startLine":13,"endLine":19},"java":{"startLine":48,"endLine":50},"cpp":{"startLine":43,"endLine":45},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '4',
        from: 'iter',
        to: 'client',
        message: 'return true',
        explanation: 'Iterator checks its internal position against the collection size.',
        highlightNodes: ['concrete-iter'],
        codeHighlight: {"typescript":{"startLine":44,"endLine":49},"python":{"startLine":13,"endLine":19},"java":{"startLine":48,"endLine":50},"cpp":{"startLine":43,"endLine":45},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '5',
        from: 'client',
        to: 'iter',
        message: 'getNext()',
        explanation: 'Client fetches the next element from the iterator.',
        highlightNodes: ['client', 'concrete-iter'],
        codeHighlight: {"typescript":{"startLine":51,"endLine":56},"python":{"startLine":13,"endLine":19},"java":{"startLine":58,"endLine":63},"cpp":{"startLine":0,"endLine":0},"go":{"startLine":1,"endLine":1}}
      },
      {
        id: '6',
        from: 'iter',
        to: 'client',
        message: 'return element',
        explanation: 'Iterator retrieves the item, increments its position, and returns the item.',
        highlightNodes: ['concrete-iter', 'concrete-coll'],
        codeHighlight: {"typescript":{"startLine":51,"endLine":56},"python":{"startLine":13,"endLine":19},"java":{"startLine":58,"endLine":63},"cpp":{"startLine":30,"endLine":33},"go":{"startLine":1,"endLine":1}}
      },
    ],
  },
  codeExamples: {
    typescript: `interface Iterator<T> {
  current(): T;
  next(): T;
  key(): number;
  valid(): boolean;
  rewind(): void;
}

interface Aggregator {
  getIterator(): Iterator<string>;
}

class AlphabeticalOrderIterator implements Iterator<string> {
  private collection: WordsCollection;
  private position: number = 0;
  private reverse: boolean = false;

  constructor(collection: WordsCollection, reverse: boolean = false) {
    this.collection = collection;
    this.reverse = reverse;
    if (reverse) {
      this.position = collection.getCount() - 1;
    }
  }

  public rewind() {
    this.position = this.reverse ? this.collection.getCount() - 1 : 0;
  }

  public current(): string {
    return this.collection.getItems()[this.position];
  }

  public key(): number {
    return this.position;
  }

  public next(): string {
    const item = this.collection.getItems()[this.position];
    this.position += this.reverse ? -1 : 1;
    return item;
  }

  public valid(): boolean {
    if (this.reverse) {
      return this.position >= 0;
    }
    return this.position < this.collection.getCount();
  }
}

class WordsCollection implements Aggregator {
  private items: string[] = [];

  public getItems(): string[] {
    return this.items;
  }

  public getCount(): number {
    return this.items.length;
  }

  public addItem(item: string): void {
    this.items.push(item);
  }

  public getIterator(): Iterator<string> {
    return new AlphabeticalOrderIterator(this);
  }

  public getReverseIterator(): Iterator<string> {
    return new AlphabeticalOrderIterator(this, true);
  }
}

function clientCode() {
  const collection = new WordsCollection();
  collection.addItem("First");
  collection.addItem("Second");
  collection.addItem("Third");

  console.log("Straight traversal:");
  const iterator = collection.getIterator();

  while (iterator.valid()) {
    console.log(iterator.next());
  }

  console.log("\\nReverse traversal:");
  const reverseIterator = collection.getReverseIterator();
  while (reverseIterator.valid()) {
    console.log(reverseIterator.next());
  }
}
clientCode();`,
    python: `from collections.abc import Iterable, Iterator
from typing import Any

class AlphabeticalOrderIterator(Iterator):
    _position: int = None
    _reverse: bool = False

    def __init__(self, collection: 'WordsCollection', reverse: bool = False) -> None:
        self._collection = collection
        self._reverse = reverse
        self._position = -1 if reverse else 0

    def __next__(self) -> Any:
        try:
            value = self._collection[self._position]
            self._position += -1 if self._reverse else 1
        except IndexError:
            raise StopIteration()
        return value

class WordsCollection(Iterable):
    def __init__(self, collection: list[Any] = None) -> None:
        self._collection = collection or []

    def __getitem__(self, index: int) -> Any:
        return self._collection[index]

    def __iter__(self) -> AlphabeticalOrderIterator:
        return AlphabeticalOrderIterator(self)

    def get_reverse_iterator(self) -> AlphabeticalOrderIterator:
        return AlphabeticalOrderIterator(self, True)

    def add_item(self, item: Any) -> None:
        self._collection.append(item)

def client_code():
    collection = WordsCollection()
    collection.add_item("First")
    collection.add_item("Second")
    collection.add_item("Third")

    print("Straight traversal:")
    for item in collection:
        print(item)

    print("\\nReverse traversal:")
    for item in collection.get_reverse_iterator():
        print(item)

if __name__ == "__main__":
    client_code()`,
    java: `import java.util.ArrayList;
import java.util.List;

interface Iterator<T> {
    boolean valid();
    T next();
}

interface Aggregator<T> {
    Iterator<T> getIterator();
}

class WordsCollection implements Aggregator<String> {
    private List<String> items = new ArrayList<>();

    public void addItem(String item) {
        items.add(item);
    }

    public List<String> getItems() {
        return items;
    }

    public int getCount() {
        return items.size();
    }

    @Override
    public Iterator<String> getIterator() {
        return new AlphabeticalOrderIterator(this, false);
    }

    public Iterator<String> getReverseIterator() {
        return new AlphabeticalOrderIterator(this, true);
    }
}

class AlphabeticalOrderIterator implements Iterator<String> {
    private WordsCollection collection;
    private int position;
    private boolean reverse;

    public AlphabeticalOrderIterator(WordsCollection collection, boolean reverse) {
        this.collection = collection;
        this.reverse = reverse;
        this.position = reverse ? collection.getCount() - 1 : 0;
    }

    @Override
    public boolean valid() {
        if (reverse) {
            return position >= 0;
        }
        return position < collection.getCount();
    }

    @Override
    public String next() {
        if (!valid()) return null;
        String item = collection.getItems().get(position);
        position += reverse ? -1 : 1;
        return item;
    }
}

public class Main {
    public static void main(String[] args) {
        WordsCollection collection = new WordsCollection();
        collection.addItem("First");
        collection.addItem("Second");
        collection.addItem("Third");

        System.out.println("Straight traversal:");
        Iterator<String> iterator = collection.getIterator();
        while (iterator.valid()) {
            System.out.println(iterator.next());
        }

        System.out.println("\\nReverse traversal:");
        Iterator<String> reverseIterator = collection.getReverseIterator();
        while (reverseIterator.valid()) {
            System.out.println(reverseIterator.next());
        }
    }
}`,
    cpp: `#include <iostream>
#include <string>
#include <vector>

template <typename T>
class Iterator {
public:
    virtual ~Iterator() {}
    virtual bool valid() const = 0;
    virtual T next() = 0;
};

template <typename T>
class Aggregator {
public:
    virtual ~Aggregator() {}
    virtual Iterator<T>* getIterator() = 0;
};

class WordsCollection;

class AlphabeticalOrderIterator : public Iterator<std::string> {
private:
    const WordsCollection* collection;
    int position;
    bool reverse;
public:
    AlphabeticalOrderIterator(const WordsCollection* collection, bool reverse);
    bool valid() const override;
    std::string next() override;
};

class WordsCollection : public Aggregator<std::string> {
private:
    std::vector<std::string> items;
public:
    void addItem(std::string item) {
        items.push_back(item);
    }
    const std::vector<std::string>& getItems() const {
        return items;
    }
    int getCount() const {
        return items.size();
    }
    Iterator<std::string>* getIterator() override {
        return new AlphabeticalOrderIterator(this, false);
    }
    Iterator<std::string>* getReverseIterator() {
        return new AlphabeticalOrderIterator(this, true);
    }
};

AlphabeticalOrderIterator::AlphabeticalOrderIterator(const WordsCollection* collection, bool reverse)
    : collection(collection), reverse(reverse) {
    position = reverse ? collection->getCount() - 1 : 0;
}

bool AlphabeticalOrderIterator::valid() const {
    if (reverse) return position >= 0;
    return position < collection->getCount();
}

std::string AlphabeticalOrderIterator::next() {
    std::string item = collection->getItems()[position];
    position += reverse ? -1 : 1;
    return item;
}

int main() {
    WordsCollection collection;
    collection.addItem("First");
    collection.addItem("Second");
    collection.addItem("Third");

    std::cout << "Straight traversal:\\n";
    Iterator<std::string>* iterator = collection.getIterator();
    while (iterator->valid()) {
        std::cout << iterator->next() << "\\n";
    }

    std::cout << "\\nReverse traversal:\\n";
    Iterator<std::string>* reverseIterator = collection.getReverseIterator();
    while (reverseIterator->valid()) {
        std::cout << reverseIterator->next() << "\\n";
    }

    delete iterator;
    delete reverseIterator;
    return 0;
}`,
    go: `package main

import "fmt"

type Iterator interface {
	Valid() bool
	Next() string
}

type Aggregator interface {
	GetIterator() Iterator
}

type WordsCollection struct {
	items []string
}

func (w *WordsCollection) AddItem(item string) {
	w.items = append(w.items, item)
}

func (w *WordsCollection) GetIterator() Iterator {
	return &AlphabeticalOrderIterator{collection: w, position: 0}
}

func (w *WordsCollection) GetReverseIterator() Iterator {
	return &AlphabeticalOrderIterator{collection: w, position: len(w.items) - 1, reverse: true}
}

type AlphabeticalOrderIterator struct {
	collection *WordsCollection
	position   int
	reverse    bool
}

func (a *AlphabeticalOrderIterator) Valid() bool {
	if a.reverse {
		return a.position >= 0
	}
	return a.position < len(a.collection.items)
}

func (a *AlphabeticalOrderIterator) Next() string {
	if !a.Valid() {
		return ""
	}
	item := a.collection.items[a.position]
	if a.reverse {
		a.position--
	} else {
		a.position++
	}
	return item
}

func main() {
	collection := &WordsCollection{}
	collection.AddItem("First")
	collection.AddItem("Second")
	collection.AddItem("Third")

	fmt.Println("Straight traversal:")
	iterator := collection.GetIterator()
	for iterator.Valid() {
		fmt.Println(iterator.Next())
	}

	fmt.Println("\\nReverse traversal:")
	reverseIterator := collection.GetReverseIterator()
	for reverseIterator.Valid() {
		fmt.Println(reverseIterator.Next())
	}
}`,
  },
};
