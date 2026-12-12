# build-tools 工具链 Agent 指引

## 知识库强制检索（动手前必读）

凡涉及本目录工具（接口拆分 / 校验 / 转换 / 插件构建等）或 SDK 构建流水线环节
（GN 生成期 → 接口拆分 → 装配 → 打包安装）的开发 / 修改 / 排查需求，
**必须先读取 sdd-insight 公共知识库中本仓的流水线知识，再动代码；禁止跳过
知识库直接实现**。

知识库位置（opencode-sdd-insight 插件自动下载维护）：

- Windows：`%LOCALAPPDATA%\sdd-insight\kb\specifications\sdk\interface-sdk_js\`
- Linux / macOS：`~/.local/share/sdd-insight/kb/specifications/sdk/interface-sdk_js/`

知识目录缺失或不完整时，先在会话内运行 `sdd-kb` 查看状态或 `sdd-kb force`
强制重新下载，完成后重试；插件不可用时读远程权威副本
https://gitcode.com/abilitykit_public/abilitykit_sdd/tree/main/specifications/sdk/interface-sdk_js
（`main` 分支）。

## 需求 → 分篇定位

入口 `AGENTS-build-pipeline.md` 的「阅读索引」表按脚本名 / 环节 / 场景映射全部
24 份分篇。**以需求中的源文件名、工具名或 JSDoc 标签（`@since` / `@systemapi` /
`@publicapi` / `@arkts` / `@noninterop` / `@unpublished` 等）为关键词在表中检索**，
命中分篇后先读分篇再动代码。

动手前先读该索引的「适用范围与修改限制」确认修改权限：本目录工具分属
sdk / 编译构建 / 安全 / 语言工具链等领域，只能修改 sdk 归属环节；
`compile-plugins/` 对应「环节 09 插件」分篇。

示例：需求「调整 api-check 插件某检查项」——由下方「目录定位」知其属
`compile-plugins/` → 打开 `AGENTS-build-pipeline.md`，以 `api-check` 检索
「阅读索引」→ 命中「环节 09 插件」行对应的分篇 → 读分篇定位脚本与流程后修改。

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
