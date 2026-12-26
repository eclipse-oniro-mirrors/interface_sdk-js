#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DEPS="$(mktemp -d /tmp/interface-sdk-js-api-metadata.XXXXXX)"
trap 'rm -rf "$DEPS"' EXIT

# Install exactly the locked dependency graph. The lock file is committed next to
# this script so the validator does not depend on whatever the registry serves
# today; `npm ci` fails instead of silently resolving different versions.
cp "${ROOT}/docs/api-metadata/package.json" "${ROOT}/docs/api-metadata/package-lock.json" "${DEPS}/"
(
  cd "${DEPS}"
  npm ci --no-audit --no-fund --silent
) >/dev/null

cd "$ROOT"
NODE_PATH="$DEPS/node_modules" node <<'NODE'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv2020 = require('ajv/dist/2020').default;
const YAML = require('yaml');

const schemaPath = path.join(process.cwd(), 'docs/api-metadata/arkts-api-metadata.schema.json');
const examplePath = path.join(process.cwd(), 'docs/api-metadata/arkts-api-metadata.example.yaml');
const commonContractPath = path.join(process.cwd(), 'docs/AGENTS-api-common-contract.md');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const commonContract = fs.readFileSync(commonContractPath, 'utf8');
assert.match(commonContract, /https:\/\/gitcode\.com\/openharmony-sig\/agents/);
assert.doesNotMatch(commonContract, /openharmonyinsight\/openharmony-skills/);
assert.match(commonContract, /--global[\s\S]*--yes/);
const example = YAML.parse(fs.readFileSync(examplePath, 'utf8'));
const ajv = new Ajv2020({allErrors: true, strict: false, formats: {date: true}});
const validate = ajv.compile(schema);

function formatErrors() {
  return (validate.errors || []).map((error) => `${error.instancePath || '/'}: ${error.message}`).join('\n');
}

function expectValid(label, data) {
  const valid = validate(data);
  assert.equal(valid, true, `${label} should be valid:\n${formatErrors()}`);
}

function expectValidCase(label, mutate) {
  const data = structuredClone(example);
  mutate(data);
  expectValid(label, data);
}

function expectInvalid(label, mutate) {
  const data = structuredClone(example);
  mutate(data);
  const valid = validate(data);
  assert.equal(valid, false, `${label} should fail closed`);
}

assert.equal(schema.properties.schemaVersion.const, '2.0.0');
assert.equal(schema.$defs.apiObject.properties.counterpart.$ref, '#/$defs/counterpart');
assert.ok(schema.$defs.apiObject.required.includes('counterpart'), 'counterpart must be required');
assert.equal(schema.$defs.counterpart.additionalProperties, false);
assert.deepEqual(schema.$defs.counterpart.properties.status.enum, ['bound', 'none']);
assert.equal(schema.$defs.counterpart.properties.targets.uniqueItems, true);
assert.deepEqual(schema.$defs.counterpart.properties.targets.items.properties.language.enum, ['c']);
assert.deepEqual(
  schema.$defs.counterpart.properties.targets.items.properties.differences.items,
  {
    enum: [
      'error-reporting',
      'asynchronous-result',
      'event-registration',
      'memory-management',
      'threading',
      'type-mapping',
      'naming',
      'platform-context',
      'other',
    ],
  },
);

expectValid('official metadata example', example);

const counterpartApi = example.apis.find((api) => api.counterpart?.status === 'bound');
assert.ok(counterpartApi, 'example should contain a counterpart binding');
assert.equal(counterpartApi.counterpart.status, 'bound');
assert.deepEqual(counterpartApi.counterpart.targets, [
  {language: 'c', apiId: 'sample.create', differences: ['error-reporting', 'type-mapping']},
]);

expectInvalid('missing counterpart must be rejected', (data) => {
  const api = data.apis.find((item) => item.counterpart);
  delete api.counterpart;
});

expectValidCase('confirmed none counterpart', (data) => {
  data.apis[0].counterpart = {status: 'none', targets: []};
});

expectInvalid('duplicate counterpart targets describe the same API', (data) => {
  const api = data.apis.find((item) => item.counterpart?.status === 'bound');
  const [firstTarget] = api.counterpart.targets;
  api.counterpart.targets.push(structuredClone(firstTarget));
});

// --- Composite language+apiId uniqueness (not expressible in JSON Schema) ---
// `uniqueItems` only rejects byte-identical objects, so two targets with the
// same language+apiId but different differences still pass the schema. The
// executable rule below is the ArkTS-provider counterpart of the C provider's
// `counterpart-rules.mjs`; keep both implementations behaviorally identical.
const {hasDuplicateCounterpartTarget} = require(
  path.join(process.cwd(), 'docs/api-metadata/counterpart-rules.cjs'),
);
{
  const api = example.apis.find((item) => item.counterpart?.status === 'bound');
  assert.equal(
    hasDuplicateCounterpartTarget(api.counterpart.targets),
    false,
    'official example must not contain a composite duplicate',
  );

  const compositeDuplicate = structuredClone(example);
  const duplicatedApi = compositeDuplicate.apis.find(
    (item) => item.counterpart?.status === 'bound',
  );
  duplicatedApi.counterpart.targets.push({
    ...duplicatedApi.counterpart.targets[0],
    differences: ['naming'],
  });
  assert.equal(
    validate(compositeDuplicate),
    true,
    'JSON Schema alone cannot reject a composite duplicate; the executable rule must',
  );
  assert.equal(
    hasDuplicateCounterpartTarget(duplicatedApi.counterpart.targets),
    true,
    'same language+apiId with different differences must fail closed',
  );

  const distinctTargets = structuredClone(example);
  const distinctApi = distinctTargets.apis.find(
    (item) => item.counterpart?.status === 'bound',
  );
  distinctApi.counterpart.targets.push({
    language: 'c',
    apiId: 'sample.other',
    differences: ['naming'],
  });
  assert.equal(hasDuplicateCounterpartTarget(distinctApi.counterpart.targets), false);
}

expectInvalid('same-language counterpart target', (data) => {
  const api = data.apis.find((item) => item.counterpart?.status === 'bound');
  api.counterpart.targets = api.counterpart.targets.map((target) => ({
    ...target,
    language: 'arkts',
  }));
});

expectInvalid('unknown counterpart target property', (data) => {
  const api = data.apis.find((item) => item.counterpart?.status === 'bound');
  api.counterpart.targets[0].evidence = 'not part of the provider contract';
});

expectInvalid('bound counterpart without targets', (data) => {
  data.apis[0].counterpart = {status: 'bound'};
});

expectInvalid('none counterpart with a target', (data) => {
  data.apis[0].counterpart = {
    status: 'none',
    targets: [{language: 'c', apiId: 'sample.create', differences: ['naming']}],
  };
});

expectInvalid('unknown counterpart difference category', (data) => {
  data.apis[0].counterpart = {
    status: 'bound',
    targets: [{language: 'c', apiId: 'sample.create', differences: ['unknown']}],
  };
});

expectInvalid('legacy schema version', (data) => {
  data.schemaVersion = '1.0.0';
});

expectValidCase('property without initializer', (data) => {
  const api = data.apis.find((item) => item.id === 'sample.validation.policy');
  delete api.initializer;
});

expectValidCase('property with non-empty initializer', (data) => {
  const api = data.apis.find((item) => item.id === 'sample.validation.policy');
  api.initializer = 'strict';
});

expectInvalid('property with null initializer', (data) => {
  const api = data.apis.find((item) => item.id === 'sample.validation.policy');
  api.initializer = null;
});

// --- ArkTSDynStaType pairing (R2/R3/R4 are schema-enforced; R1/R5 are cross-item) ---
assert.deepEqual(
  schema.$defs.apiObject.properties.pairedArkTSDynAPIs.items,
  {type: 'string', minLength: 1},
);
assert.deepEqual(
  schema.$defs.apiObject.properties.pairedArkTSStaAPIs.items,
  {type: 'string', minLength: 1},
);

expectInvalid('dynamic ArkTSDynStaType without pairedArkTSStaAPIs', (data) => {
  data.apis[0].ArkTSDynStaType = 'dynamic';
});

expectInvalid('static ArkTSDynStaType without pairedArkTSDynAPIs', (data) => {
  data.apis[0].ArkTSDynStaType = 'static';
});

expectInvalid('dynamic ArkTSDynStaType with the wrong-direction field', (data) => {
  data.apis[0].ArkTSDynStaType = 'dynamic';
  data.apis[0].pairedArkTSDynAPIs = [data.apis[1].id];
});

expectInvalid('static ArkTSDynStaType with the wrong-direction field', (data) => {
  data.apis[0].ArkTSDynStaType = 'static';
  data.apis[0].pairedArkTSStaAPIs = [data.apis[1].id];
});

expectInvalid('dynamic-only ArkTSDynStaType with a pairing field', (data) => {
  data.apis[0].ArkTSDynStaType = 'dynamic-only';
  data.apis[0].pairedArkTSStaAPIs = [data.apis[1].id];
});

expectInvalid('dynamic-and-static ArkTSDynStaType with a pairing field', (data) => {
  data.apis[0].ArkTSDynStaType = 'dynamic-and-static';
  data.apis[0].pairedArkTSStaAPIs = [data.apis[1].id];
});

expectInvalid('pairing field without ArkTSDynStaType', (data) => {
  data.apis[0].pairedArkTSStaAPIs = [data.apis[1].id];
});

expectValidCase('paired dynamic and static declarations', (data) => {
  data.apis[0].ArkTSDynStaType = 'dynamic';
  data.apis[1].ArkTSDynStaType = 'static';
  data.apis[0].pairedArkTSStaAPIs = [data.apis[1].id];
  data.apis[1].pairedArkTSDynAPIs = [data.apis[0].id];
});

expectValidCase('N:M pairing is allowed', (data) => {
  data.apis[0].ArkTSDynStaType = 'dynamic';
  data.apis[1].ArkTSDynStaType = 'static';
  data.apis[2].ArkTSDynStaType = 'static';
  data.apis[0].pairedArkTSStaAPIs = [data.apis[1].id, data.apis[2].id];
  data.apis[1].pairedArkTSDynAPIs = [data.apis[0].id];
  data.apis[2].pairedArkTSDynAPIs = [data.apis[0].id];
});

// R1 (existence) and R5 (reciprocity) are cross-item rules.
function pairingIssues(data) {
  const byId = new Map(data.apis.map((api) => [api.id, api]));
  const issues = [];
  const forward = [
    ['pairedArkTSStaAPIs', 'static', 'pairedArkTSDynAPIs'],
    ['pairedArkTSDynAPIs', 'dynamic', 'pairedArkTSStaAPIs'],
  ];
  for (const api of data.apis) {
    for (const [field, expectedTagType, reverseField] of forward) {
      for (const targetId of api[field] || []) {
        const target = byId.get(targetId);
        if (!target) {
          issues.push(`${api.id}: ${field} references unknown API ${targetId}`);
          continue;
        }
        if (target.ArkTSDynStaType !== expectedTagType) {
          issues.push(`${api.id}: ${field} target ${targetId} must be ${expectedTagType}`);
        }
        if (!(target[reverseField] || []).includes(api.id)) {
          issues.push(`${api.id}: ${field} target ${targetId} does not point back`);
        }
      }
    }
  }
  return issues;
}

assert.deepEqual(pairingIssues(example), [], 'example pairing must be closed');

{
  const dangling = structuredClone(example);
  dangling.apis[0].ArkTSDynStaType = 'dynamic';
  dangling.apis[0].pairedArkTSStaAPIs = ['missing.api'];
  assert.ok(
    pairingIssues(dangling).some((issue) => issue.includes('references unknown API')),
    'R1 must reject dangling pairing references',
  );
}

{
  const oneWay = structuredClone(example);
  oneWay.apis[0].ArkTSDynStaType = 'dynamic';
  oneWay.apis[1].ArkTSDynStaType = 'static';
  oneWay.apis[0].pairedArkTSStaAPIs = [oneWay.apis[1].id];
  oneWay.apis[1].pairedArkTSDynAPIs = [];
  assert.ok(
    pairingIssues(oneWay).some((issue) => issue.includes('does not point back')),
    'R5 must reject one-way pairing',
  );
}

console.log('ArkTS API metadata validation passed.');
NODE
