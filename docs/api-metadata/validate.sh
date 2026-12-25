#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DEPS="$(mktemp -d /tmp/interface-sdk-js-api-metadata.XXXXXX)"
trap 'rm -rf "$DEPS"' EXIT

npm install --prefix "$DEPS" --no-audit --no-fund --silent ajv@8.20.0 yaml@2.9.1 >/dev/null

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
const ajv = new Ajv2020({allErrors: true, strict: false});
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

expectInvalid('same-language counterpart target', (data) => {
  const api = data.apis.find((item) => item.counterpart?.status === 'bound');
  api.counterpart.targets = api.counterpart.targets.map((target) => ({
    ...target,
    language: 'arkts',
  }));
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

console.log('ArkTS API metadata validation passed.');
NODE
