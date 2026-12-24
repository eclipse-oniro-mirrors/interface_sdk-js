# API common contract integration

This repository consumes the shared API common knowledge layer from the external `ohos-design-api-common-contract` skill.

The skill owns:

- cross-language counterpart relationship status and reciprocal binding rules represented by the `counterpart` field;
- shared API version and availability rules;
- shared multi-device support and behavior-difference rules;
- shared difference categories;
- shared API documentation principles;
- shared declaration-evidence principles;
- shared migration principles;
- the abstract language-provider protocol.

This repository owns only the ArkTS API provider representation of those rules. It must not redefine the shared version, multi-device, difference-category, or cross-language counterpart semantics. ArkTS language syntax and type-system semantics remain external ArkTS language knowledge and are resolved through the ODK routing index.

When generating or validating ArkTS API metadata, load the shared skill first, close all hit ArkTS language routes, then apply the ArkTS metadata schema, JSDoc rules, and other language-specific rules from this repository.

If the skill is not installed, install it with:

```bash
npx @openharmonyinsight/skills@latest add \
  https://gitcode.com/openharmony-sig/agents \
  --skill ohos-design-api-common-contract \
  --agent codex \
  --global \
  --yes
```

Replace `codex` with the current agent name. Do not start API contract generation until this prerequisite is loaded.
