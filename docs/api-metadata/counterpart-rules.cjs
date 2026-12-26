/**
 * Executable counterpart rules that JSON Schema cannot express.
 *
 * `uniqueItems` only rejects byte-identical objects, so two targets with the
 * same `language + apiId` but different `differences` still pass the schema.
 * This module owns that composite-identity rule for the ArkTS provider. It
 * mirrors `interface_sdk_c/docs/api-metadata/counterpart-rules.mjs`; keep the
 * two implementations behaviorally identical.
 */

function hasDuplicateCounterpartTarget(targets) {
  const seen = new Set();
  return targets.some((target) => {
    const key = `${target.language}:${target.apiId}`;
    if (seen.has(key)) {
      return true;
    }
    seen.add(key);
    return false;
  });
}

module.exports = { hasDuplicateCounterpartTarget };
