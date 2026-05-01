import { getAllPatterns } from './lib/patterns/index';

const patterns = getAllPatterns();
for (const p of patterns) {
  if (!p) {
    console.log("Found undefined pattern in index!");
    continue;
  }
  const nodes = p.structureDiagram?.nodes;
  if (!nodes) {
    console.log(`Pattern ${p.metadata.id} has no nodes array!`);
    continue;
  }
  for (let i = 0; i < nodes.length; i++) {
    if (!nodes[i]) {
      console.log(`Pattern ${p.metadata.id} has undefined node at index ${i}`);
    } else if (nodes[i].x === undefined) {
      console.log(`Pattern ${p.metadata.id} node ${i} has undefined x`);
    }
  }
}
console.log("Done checking patterns.");
