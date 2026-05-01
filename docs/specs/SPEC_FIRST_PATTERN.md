# First Pattern to Build: Observer

Build Observer end-to-end before creating any other pattern.
This validates the full pipeline: data schema → ClassDiagram → SequenceDiagram → CodeSandbox → code highlight sync.

## metadata
- id: "observer"
- name: "Observer"
- type: behavioral
- difficulty: 1 (easy)
- intent: "Define a one-to-many dependency so all dependents are notified automatically when the subject changes."
- relatedPatterns: ["mediator", "iterator", "strategy"]

## structureDiagram nodes (approximate SVG positions)
- Observer (interface) — x:40  y:80  — methods: [update()]
- Subject             — x:280 y:80  — methods: [subscribe(), unsubscribe(), notify()]
- EmailAlert          — x:40  y:240 — methods: [update(), send()]
- SMSAlert            — x:200 y:240 — methods: [update()]

## structureDiagram edges
- Subject → Observer: association ("notifies")
- EmailAlert → Observer: implements
- SMSAlert → Observer: implements

## runtimeSequence actors
- client: "Client"
- subject: "Subject"
- emailAlert: "EmailAlert"
- smsAlert: "SMSAlert"

## runtimeSequence steps (6 steps, with codeHighlight)
1. client → subject: "subscribe(emailAlert)" — "Client registers EmailAlert as an observer"
   highlightNodes: [subject, emailAlert]
   codeHighlight: { language: 'typescript', startLine: 6, endLine: 8 }

2. client → subject: "subscribe(smsAlert)" — "Client registers SMSAlert as an observer"
   highlightNodes: [subject, smsAlert]
   codeHighlight: { language: 'typescript', startLine: 6, endLine: 8 }

3. client → subject: "setState(newData)" — "Client triggers a state change on the Subject"
   highlightNodes: [subject]
   codeHighlight: { language: 'typescript', startLine: 14, endLine: 16 }

4. subject → emailAlert: "update()" — "Subject notifies EmailAlert — it runs update()"
   highlightNodes: [subject, emailAlert]
   codeHighlight: { language: 'typescript', startLine: 14, endLine: 16 }

5. subject → smsAlert: "update()" — "Subject notifies SMSAlert — it runs update()"
   highlightNodes: [subject, smsAlert]
   codeHighlight: { language: 'typescript', startLine: 29, endLine: 31 }

6. emailAlert → emailAlert: "send()" — "EmailAlert reacts by sending an email internally"
   highlightNodes: [emailAlert]
   codeHighlight: { language: 'typescript', startLine: 23, endLine: 25 }

## codeExamples (TypeScript)
````typescript
interface Observer {
  update(data: unknown): void;
}

class Subject {
  private observers: Observer[] = [];

  subscribe(o: Observer) { this.observers.push(o); }
  unsubscribe(o: Observer) {
    this.observers = this.observers.filter(obs => obs !== o);
  }
  notify(data: unknown) {
    this.observers.forEach(o => o.update(data));
  }
}

class EmailAlert implements Observer {
  update(data: unknown) { this.send(data); }
  private send(data: unknown) { console.log("Email:", data); }
}

class SMSAlert implements Observer {
  update(data: unknown) { console.log("SMS:", data); }
}
````

---