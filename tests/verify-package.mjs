import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert.ok(pkg.n8n?.nodes?.length >= 1, 'package.json n8n.nodes must be declared');
assert.ok(pkg.n8n?.credentials?.length >= 1, 'package.json n8n.credentials must be declared');
for (const rel of [...pkg.n8n.nodes, ...pkg.n8n.credentials]) {
  assert.ok(fs.existsSync(path.resolve(rel)), `Missing compiled artifact: ${rel}`);
}
const wf = JSON.parse(fs.readFileSync('workflows/quickstart-workflow.json', 'utf8'));
assert.equal(wf.nodes.length, 2);
assert.equal(wf.nodes[1].type, "n8n-nodes-seedance-3.n8nnodesseedance3");
console.log('Verified n8n package metadata, dist artifacts, and quickstart workflow.');
