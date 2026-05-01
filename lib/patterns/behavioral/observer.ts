// filepath: lib/patterns/behavioral/observer.ts

import type { PatternDefinition } from '../types';

export const observerPattern: PatternDefinition = {
  metadata: {
    id: 'observer',
    name: 'Observer',
    type: 'behavioral',
    difficulty: 1,
    intent: 'Define a one-to-many dependency so all dependents are notified automatically when the subject changes.',
    relatedPatterns: ['mediator', 'iterator', 'strategy'],
  },
  structureDiagram: {
    nodes: [
      {
        id: 'observer',
        label: 'Observer',
        role: 'interface',
        methods: ['update()'],
        x: 40,
        y: 60,
        width: 160,
        height: 80,
      },
      {
        id: 'subject',
        label: 'Subject',
        role: 'abstract',
        methods: ['subscribe()', 'unsubscribe()', 'notify()'],
        fields: ['observers: Observer[]'],
        x: 300,
        y: 60,
        width: 200,
        height: 110,
      },
      {
        id: 'emailAlert',
        label: 'EmailAlert',
        role: 'concrete',
        methods: ['update()', 'send()'],
        x: 40,
        y: 260,
        width: 170,
        height: 80,
      },
      {
        id: 'smsAlert',
        label: 'SMSAlert',
        role: 'concrete',
        methods: ['update()'],
        x: 300,
        y: 260,
        width: 160,
        height: 60,
      },
    ],
    edges: [
      {
        id: 'subject-to-observer',
        from: 'subject',
        to: 'observer',
        type: 'association',
        label: 'notifies',
      },
      {
        id: 'emailAlert-implements-observer',
        from: 'emailAlert',
        to: 'observer',
        type: 'implements',
      },
      {
        id: 'smsAlert-implements-observer',
        from: 'smsAlert',
        to: 'observer',
        type: 'implements',
      },
    ],
  },
  runtimeSequence: {
    actors: [
      { id: 'client', label: 'Client', role: 'Initiates the interaction' },
      { id: 'subject', label: 'Subject', role: 'Manages observers and notifies them' },
      { id: 'emailAlert', label: 'EmailAlert', role: 'Concrete observer - sends emails' },
      { id: 'smsAlert', label: 'SMSAlert', role: 'Concrete observer - sends SMS' },
    ],
    steps: [
      {
        id: 'step1',
        from: 'client',
        to: 'subject',
        message: 'subscribe(emailAlert)',
        explanation: 'Client registers EmailAlert as an observer',
        highlightNodes: ['subject', 'emailAlert'],
        codeHighlight: {
          typescript: { startLine: 8, endLine: 10 },
          python: { startLine: 12, endLine: 13 },
          java: { startLine: 10, endLine: 12 },
          cpp: { startLine: 16, endLine: 18 },
          go: { startLine: 12, endLine: 14 }
        },
      },
      {
        id: 'step2',
        from: 'client',
        to: 'subject',
        message: 'subscribe(smsAlert)',
        explanation: 'Client registers SMSAlert as an observer',
        highlightNodes: ['subject', 'smsAlert'],
        codeHighlight: {
          typescript: { startLine: 8, endLine: 10 },
          python: { startLine: 12, endLine: 13 },
          java: { startLine: 10, endLine: 12 },
          cpp: { startLine: 16, endLine: 18 },
          go: { startLine: 12, endLine: 14 }
        },
      },
      {
        id: 'step3',
        from: 'client',
        to: 'subject',
        message: 'setState(newData)',
        explanation: 'Client triggers a state change on the Subject',
        highlightNodes: ['subject'],
        codeHighlight: {
          typescript: { startLine: 16, endLine: 18 },
          python: { startLine: 18, endLine: 20 },
          java: { startLine: 18, endLine: 22 },
          cpp: { startLine: 24, endLine: 28 },
          go: { startLine: 25, endLine: 29 }
        },
      },
      {
        id: 'step4',
        from: 'subject',
        to: 'emailAlert',
        message: 'update()',
        explanation: 'Subject notifies EmailAlert — it runs update()',
        highlightNodes: ['subject', 'emailAlert'],
        codeHighlight: {
          typescript: { startLine: 22, endLine: 24 },
          python: { startLine: 23, endLine: 24 },
          java: { startLine: 28, endLine: 30 },
          cpp: { startLine: 33, endLine: 35 },
          go: { startLine: 33, endLine: 35 }
        },
      },
      {
        id: 'step5',
        from: 'subject',
        to: 'smsAlert',
        message: 'update()',
        explanation: 'Subject notifies SMSAlert — it runs update()',
        highlightNodes: ['subject', 'smsAlert'],
        codeHighlight: {
          typescript: { startLine: 32, endLine: 34 },
          python: { startLine: 30, endLine: 31 },
          java: { startLine: 39, endLine: 41 },
          cpp: { startLine: 44, endLine: 46 },
          go: { startLine: 43, endLine: 45 }
        },
      },
      {
        id: 'step6',
        from: 'emailAlert',
        to: 'emailAlert',
        message: 'send()',
        explanation: 'EmailAlert reacts by sending an email internally',
        highlightNodes: ['emailAlert'],
        codeHighlight: {
          typescript: { startLine: 26, endLine: 28 },
          python: { startLine: 26, endLine: 27 },
          java: { startLine: 32, endLine: 34 },
          cpp: { startLine: 37, endLine: 39 },
          go: { startLine: 37, endLine: 39 }
        },
      },
    ],
  },
  codeExamples: {
    typescript: `interface Observer {
  update(data: unknown): void;
}

class Subject {
  private observers: Observer[] = [];

  subscribe(o: Observer) {
    this.observers.push(o);
  }

  unsubscribe(o: Observer) {
    this.observers = this.observers.filter(obs => obs !== o);
  }

  notify(data: unknown) {
    this.observers.forEach(o => o.update(data));
  }
}

class EmailAlert implements Observer {
  update(data: unknown) {
    this.send(data);
  }

  private send(data: unknown) {
    console.log("Email:", data);
  }
}

class SMSAlert implements Observer {
  update(data: unknown) {
    console.log("SMS:", data);
  }
}`,
    python: `from abc import ABC, abstractmethod
from typing import List

class Observer(ABC):
    @abstractmethod
    def update(self, data):
        pass

class Subject:
    def __init__(self):
        self._observers: List[Observer] = []

    def subscribe(self, o: Observer):
        self._observers.append(o)

    def unsubscribe(self, o: Observer):
        self._observers.remove(o)

    def notify(self, data):
        for observer in self._observers:
            observer.update(data)

class EmailAlert(Observer):
    def update(self, data):
        self._send(data)

    def _send(self, data):
        print(f"Email: {data}")

class SMSAlert(Observer):
    def update(self, data):
        print(f"SMS: {data}")`,
    java: `import java.util.ArrayList;
import java.util.List;

interface Observer {
    void update(Object data);
}

class Subject {
    private List<Observer> observers = new ArrayList<>();

    public void subscribe(Observer o) {
        observers.add(o);
    }

    public void unsubscribe(Observer o) {
        observers.remove(o);
    }

    public void notify(Object data) {
        for (Observer o : observers) {
            o.update(data);
        }
    }
}

class EmailAlert implements Observer {
    @Override
    public void update(Object data) {
        send(data);
    }

    private void send(Object data) {
        System.out.println("Email: " + data);
    }
}

class SMSAlert implements Observer {
    @Override
    public void update(Object data) {
        System.out.println("SMS: " + data);
    }
}`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

class Observer {
public:
    virtual ~Observer() = default;
    virtual void update(const std::string& data) = 0;
};

class Subject {
private:
    std::vector<Observer*> observers;
public:
    void subscribe(Observer* o) {
        observers.push_back(o);
    }
    
    void unsubscribe(Observer* o) {
        observers.erase(std::remove(observers.begin(), observers.end(), o), observers.end());
    }
    
    void notify(const std::string& data) {
        for (auto* o : observers) {
            o->update(data);
        }
    }
};

class EmailAlert : public Observer {
public:
    void update(const std::string& data) override {
        send(data);
    }
private:
    void send(const std::string& data) {
        std::cout << "Email: " << data << "\\n";
    }
};

class SMSAlert : public Observer {
public:
    void update(const std::string& data) override {
        std::cout << "SMS: " << data << "\\n";
    }
};`,
    go: `package main

import "fmt"

type Observer interface {
	Update(data interface{})
}

type Subject struct {
	observers []Observer
}

func (s *Subject) Subscribe(o Observer) {
	s.observers = append(s.observers, o)
}

func (s *Subject) Unsubscribe(o Observer) {
	for i, obs := range s.observers {
		if obs == o {
			s.observers = append(s.observers[:i], s.observers[i+1:]...)
			break
		}
	}
}

func (s *Subject) Notify(data interface{}) {
	for _, o := range s.observers {
		o.Update(data)
	}
}

type EmailAlert struct{}

func (e *EmailAlert) Update(data interface{}) {
	e.send(data)
}

func (e *EmailAlert) send(data interface{}) {
	fmt.Printf("Email: %v\\n", data)
}

type SMSAlert struct{}

func (s *SMSAlert) Update(data interface{}) {
	fmt.Printf("SMS: %v\\n", data)
}`,
  },
};