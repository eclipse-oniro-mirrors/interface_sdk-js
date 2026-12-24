# AGENTS.md

## Repository Overview

**OpenHarmony interface_sdk-js** — JavaScript/TypeScript API 声明文件公共仓。存储 `.d.ts` / `.d.ets` 声明文件及配套的 API 工具链。

- **默认分支**: `master`
- **许可证**: Apache License 2.0

## Directory Structure

```
api/                          # API 声明文件（英文）
├── @ohos.×××.d.ts            # OpenHarmony 系统 API 声明
├── @system.×××.d.ts          # 已废弃（deprecated）的 API
├── @internal/component/ets/  # 声明式开发范式组件声明文件（140+ 个）
├── @internal/ets/            # ArkUI 全局组件
├── config/                   # 基于 JS 扩展的类 Web 范式（css/hml）
└── form/                     # JS 服务卡片
arkts/                        # ArkTS 语言层 API 声明
├── @arkts.lang.d.ets
├── @arkts.collections.d.ets
├── @arkts.math.Decimal.d.ets
├── @arkts.utils.d.ets
└── builtin/                 # 内建类型（ArkTS-Dyn / ArkTS-Sta）
kits/                         # Kit 聚合声明文件（@kit.×××.d.ts）
zh-cn/                        # API 声明文件中文翻译
build-tools/                  # API 相关工具链
docs/                         # 文档（AGENTS-*.md 知识库；build-pipeline/ 构建流水线分篇）
```

## API File Types

| 后缀 | 含义 |
|------|------|
| `.d.ts` | TypeScript 声明文件 |
| `.d.ets` | ArkTS 声明文件 |
| `.static.d.ets` | ArkTS-Sta API 声明文件 |

## API Design Knowledge Index（知识分类）

AI agents and tools must use this root `AGENTS.md` as the stable knowledge entry.
They must not assume or hardcode repository-internal paths; if a document moves,
update only the links in this index.

| 知识分类 | Required when | Entry |
|----------------|---------------|-------|
| JSDoc / declaration-comment rules | every API design or validation task | [AGENTS-jsdoc-rules.md](./docs/AGENTS-jsdoc-rules.md) |
| External ArkTS language knowledge | ArkTS syntax, type-system semantics, or TS→ArkTS migration is needed | External: ODK ArkTS routing index (`ts-to-arkts`, `syntax-spec`, feature keys) |
| ArkTS API metadata format and schema | generating, validating, or consuming ArkTS metadata | [AGENTS-api-metadata.md](./docs/AGENTS-api-metadata.md) |
| ArkTS-Sta API declaration and SDK packaging rules | `.static.d.ets`, ArkTS-Sta/Dyn API declaration decisions, or ArkTS-Sta SDK packaging concerns | [AGENTS-arkts-sta.md](./docs/AGENTS-arkts-sta.md) |
| Build pipeline & SDK packaging internals | working on `build/ohos/sdk` scripts, GN-gen flow, interface-source split, or SDK artifact layout | [AGENTS-build-pipeline.md](./docs/AGENTS-build-pipeline.md) |
| API common contract integration | every API design or validation task | Prerequisite: `ohos-design-api-common-contract` skill → [AGENTS-api-common-contract.md](./docs/AGENTS-api-common-contract.md) |

The ArkTS metadata guide dynamically links to:

- Schema: `arkts-api-metadata.schema.json`
- Example: `arkts-api-metadata.example.yaml`

Consumers must resolve those artifacts through
[AGENTS-api-metadata.md](./docs/AGENTS-api-metadata.md), not by hardcoding their
paths.

Load the API common contract skill first: it owns shared API version and availability,
multi-device support and behavior differences, and cross-language counterpart
relationships. For ArkTS API design work, close all hit ArkTS language routes before
reading the ArkTS API provider rules. The declaration-comment and applicable metadata-schema
entries are mandatory for API contract generation. A deterministic shared rule,
such as the system-release-to-API-version mapping, must be used directly and
cited as the evidence source; do not ask the developer to reconfirm a fact
already resolved by that rule.

ArkTS language syntax and type-system semantics are not indexed in this
repository. For ArkTS API work, resolve them through the ODK ArkTS routing
index (`ts-to-arkts`, `syntax-spec`, and feature-specific keys). This repository
indexes only ArkTS API provider rules: API declaration, metadata, JSDoc, and SDK packaging
rules.

The SDK build pipeline knowledge (GN generation, interface-source split,
assembly, packaging/install) is indexed under
[AGENTS-build-pipeline.md](./docs/AGENTS-build-pipeline.md); load the relevant
stage docs there when working on build scripts or SDK artifact layout.

## Important Notes

- **中文翻译同步**: `zh-cn/` 目录结构需与 `api/`, `arkts/`, `kits/` 保持一致
- **Kit 文件**: `kits/@kit.×××.d.ts` 是聚合入口，通过 import 汇集各子系统 API
- **条件编译**: 修改 API 文件时注意 `/*** if arkts dynamic/static */` 块，确保两阶段都正确
