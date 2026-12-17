# build-tools 工具链 Agent 指引

## 知识库强制检索（动手前必读）

凡涉及本目录工具（接口拆分 / 校验 / 转换 / 插件构建等）或 SDK 构建流水线环节
（GN 生成期 → 接口拆分 → 装配 → 打包安装）的开发 / 修改 / 排查需求，
**必须先读取 sdd-insight 公共知识库中本仓的知识，再动代码；禁止跳过
知识库直接实现**。

知识库位置（opencode-sdd-insight 插件自动下载维护）：

- Windows：`%LOCALAPPDATA%\sdd-insight\kb\specifications\sdk\interface-sdk_js\`
- Linux / macOS：`~/.local/share/sdd-insight/kb/specifications/sdk/interface-sdk_js/`

该目录下 `README.md` 是唯一入口（总览 + 路由 + 两条业务线各自的知识索引）：

- SDK 构建流水线（GN 生成期 → 接口拆分 → 装配 → 打包安装）：「SDK 构建流水线
  知识索引」（含「适用范围与修改限制」「阅读索引」两小节），分篇在 `build-pipeline/`
- ArkTS 编译期插件（api-check / api-transform 源码与 AST 行为）：「ArkTS 编译器
  插件知识索引」（含「适用范围与修改限制」「阅读索引」两小节），分篇在
  `sdk_lint_static/`

知识目录缺失或不完整时，先在会话内运行 `sdd-kb` 查看状态或 `sdd-kb force`
强制重新下载，完成后重试；插件不可用时读远程权威副本
https://gitcode.com/abilitykit_public/abilitykit_sdd/tree/main/specifications/sdk/interface-sdk_js
（`main` 分支）。

## 需求 → 分篇定位

**先按改动落在哪个子目录选入口，再以需求中的源文件名、工具名或 JSDoc 标签
（`@since` / `@systemapi` / `@publicapi` / `@arkts` / `@noninterop` / `@unpublished`
等）在入口的「阅读索引」表中检索**，命中分篇后先读分篇再动代码：

- 非插件类（顶层拆分 / 校验 / 转换脚本、`permissions_converter/` /
  `collect_api/` 等）→ 查「SDK 构建流水线知识索引」的「阅读索引」，其按
  脚本名 / 环节 / 场景映射 `build-pipeline/` 各分篇
- 插件类（`compile-plugins/` 下 api-check / api-transform 的检查规则、版本
  校验、AST 遍历、`apiAvailable` 转换）→ 查「ArkTS 编译器插件知识索引」的
  「阅读索引」
- 插件构建 / 产物安装排查（npm + Babel 编译、`ui-plugins/lib` 落盘）→
  两个视角都看：插件索引「阅读索引」的「构建与集成」行与流水线索引
  「阅读索引」的「环节 09 插件」行（同一份源码的源码视角与打包视角，互为补充）

动手前先读对应子域索引的「适用范围与修改限制」小节确认修改
权限：本目录工具分属
sdk / 编译构建 / 安全 / 语言工具链等领域，只能修改 sdk 归属环节。

示例：需求「调整 api-check 插件某检查项」——由下方「目录定位」知其属
`compile-plugins/` → 打开 `README.md`，按插件索引「阅读索引」的「检查规则」
行命中对应分篇 → 读分篇定位规则与错误码后修改；
若还需了解插件如何被构建安装进 SDK，补看流水线索引「环节 09 插件」分篇。

## ODK 流程阶段 ↔ 知识库强制读取点

经 ODK 流程交付涉及本目录工具的变更时，各阶段
**动笔前先读命中分篇**，把读到的**事实**（而非「已读知识库」的标记）写进
产物对应章节。按**产物文件**触发，与具体 odk-* / bridge 命令无关，手工编辑
产物同样适用：

| 产物 | 动笔前必读 | 分篇事实填充的章节 |
|------|-----------|------------------|
| `proposal.md` | 索引「适用范围与修改限制」+ 命中分篇 | Agent Scope Guard（允许目录 / 禁止修改）、影响范围、外部依赖 |
| `spec.md` | 命中分篇的行为契约（触发条件 / 输入输出 / 失败处理 / 错误码） | WHEN/THEN AC、错误码、验证映射 |
| `design.md` | 对应业务线总览分篇 + 命中分篇约束 | 决策对比、架构图 |
| `execution-plan.md` | 命中分篇的源码定位 | 代码范围映射（Task → file） |
| 代码实现 | 分篇全篇（上方强制检索规则） | 代码范围映射回填实际文件 |
| review / validate | 按改动重新命中分篇 | 检视与验证基准 |

约束：

- 每个阶段（产物）只读该阶段命中的分篇——渐进式按需加载，禁止「整单只在
  第一阶段读一次」或「每阶段全量读」两个极端
- 分篇读取被截断时必须续读至结尾，不得带着截断状态工作
- 每轮涉及模块工作的回答，声明所属阶段（产物）与命中的分篇及关键词
- 引用知识库内容一律用章节标题、表格名、行名等语义锚点，不用章节编号或
  分篇文件名（避免与 KB 结构形成双重事实源）
- 外部依赖、错误码、文件路径必须是分篇或源码能证实的事实，不得凭模型记忆
  填写；分篇与源码冲突时以源码为准，并用 `sdd-issue` 上报差异

## 目录定位

本目录是 SDK 接口处理工具链源码区：接口拆分与校验（`handleApiFiles.js` /
`checkApiVersion.js` / `delete_systemapi_plugin*.js` / `adjust_api_annotation.js` /
`intToNumber.js` 等顶层脚本）、declgen 互操作（`interop/`）、api-check /
api-transform 插件（`compile-plugins/`）、权限转换（`permissions_converter/`）、
API 收集与比对（`collect_api/` / `api_diff/` / `compare_sdk_files/`）。工具与
流水线环节的对应关系见知识库各分篇。

## 约束

- 流水线知识以 sdd-insight 知识库为唯一事实源，不在本仓库自建或复制
- 路径占位 `out/<产品>/...` 为构建产物，不手改生成物；修改回到本目录源码。
