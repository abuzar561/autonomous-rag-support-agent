const fs = require('fs');
const path = require('path');

const root = process.cwd();
const workflowPath = path.join(root, 'workflow', 'autonomous-rag-support-agent.json');

const requiredFiles = [
  'README.md',
  'LICENSE',
  '.env.example',
  'assets/workflow-preview.png',
  'workflow/autonomous-rag-support-agent.json',
  'workflow/README.md',
  'docs/SETUP.md',
  'docs/WORKFLOW.md',
  'docs/SUPABASE.md',
  'docs/TROUBLESHOOTING.md',
  'supabase/schema.sql',
];

const requiredNodes = [
  'Telegram Trigger',
  'Query Embeddings OpenAI',
  'Retrieve Support Context',
  'Generate Support Answer',
  'OpenAI Chat Model',
  'Parse Agent Response',
  'Confidence Above Threshold?',
  'Send Confident Answer',
  'Send Escalation Message',
  'Manual Ingest Trigger',
  'Seed Sample Knowledge',
  'Insert Knowledge Documents',
  'Ingestion Embeddings OpenAI',
];

const forbiddenWorkflowPatterns = [
  { name: 'exported credentials', pattern: /"credentials"\s*:/ },
  { name: 'webhook ids', pattern: /"webhookId"\s*:/ },
  { name: 'instance id', pattern: /"instanceId"\s*:/ },
  { name: 'workflow id', pattern: /"id"\s*:\s*"gR4fXihKn58A16ds"/ },
  { name: 'pin data user sample', pattern: /"pinData"\s*:\s*\{\s*"Telegram Trigger"/ },
  { name: 'mojibake', pattern: /â/ },
  { name: 'hard-coded support phone', pattern: /\+92-300-1234567/ },
  { name: 'private sample Telegram username', pattern: /Abuzar012|6182960264/ },
];

function fail(message) {
  console.error(`Validation failed: ${message}`);
  process.exitCode = 1;
}

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    fail(`missing required file: ${file}`);
  }
}

let workflow;
let workflowRaw = '';

try {
  workflowRaw = fs.readFileSync(workflowPath, 'utf8');
  workflow = JSON.parse(workflowRaw);
} catch (error) {
  fail(`workflow JSON is invalid: ${error.message}`);
}

if (workflow) {
  if (!Array.isArray(workflow.nodes)) {
    fail('workflow.nodes must be an array');
  }

  if (!workflow.connections || typeof workflow.connections !== 'object') {
    fail('workflow.connections must be an object');
  }

  const nodeNames = new Set(workflow.nodes.map((node) => node.name));

  for (const nodeName of requiredNodes) {
    if (!nodeNames.has(nodeName)) {
      fail(`missing required node: ${nodeName}`);
    }
  }

  const referencedNodes = [];

  function collectConnectionRefs(value) {
    if (Array.isArray(value)) {
      value.forEach(collectConnectionRefs);
      return;
    }

    if (!value || typeof value !== 'object') return;

    if (typeof value.node === 'string') {
      referencedNodes.push(value.node);
    }

    Object.values(value).forEach(collectConnectionRefs);
  }

  collectConnectionRefs(workflow.connections);

  for (const nodeName of referencedNodes) {
    if (!nodeNames.has(nodeName)) {
      fail(`connection references missing node: ${nodeName}`);
    }
  }

  for (const node of workflow.nodes) {
    if (Object.prototype.hasOwnProperty.call(node, 'credentials')) {
      fail(`node should not export credentials: ${node.name}`);
    }
  }

  for (const { name, pattern } of forbiddenWorkflowPatterns) {
    if (pattern.test(workflowRaw)) {
      fail(`workflow contains ${name}`);
    }
  }
}

if (!process.exitCode) {
  console.log('Workflow validation passed.');
}
