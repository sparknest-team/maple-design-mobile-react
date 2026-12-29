# Maple Design Mobile React

React + TypeScript + Less，pnpm monorepo。目录使用职责名，所有包名（含私有包）使用 -react 后缀，React 的状态、事件、ref 与生命周期按 React 约定实现。

## 四库全量一致性设计与新增评估铁律（最高优先级）

本仓库（移动端 React）与同级 `maple-design-mobile`（移动端 Vue）、`cedar-design-web`（桌面端 Vue）、`cedar-design-web-react`（桌面端 React）属于**同一套设计系统的四端同构实现**，**组件库内的所有内容（组件、子包、API 与类型命名、Design Token、内置工具类与 UnoCSS/Tailwind Preset、示例场景、全部指南与组件中英双语文档大纲）都必须四库对齐**。

- **任何新增或变更必须先做四库一致性评估**：新增或修改任何组件、API、Token、Preset、指南页（`packages/ui/docs/**`）、样式专题页（`packages/ui/docs/style-topics/*`）或组件文档前，**必须先核对四个仓库现状并向开发者明确说明四库一致性评估结果**（哪些需四库全量同步、哪些属于移动/桌面或 React/Vue 的合理平台特例；不确定时主动请开发者确认，严禁只改本仓库或单一语言，也严禁脱离同级规范自行发明另一套指南章节结构）。
- **公共文档一次改齐 4 库 × 中英双语（8 份）**：修改公共指南或样式专题时，必须对照同级工作区根 `../AGENTS.md` 的四库物理路径映射表同步更新四库中英文文档（注意本库样式专题若同时涉及 `packages/ui/docs/style-topics/<topic>.*.md` 与 `packages/ui/src/<topic>/docs/*`，两处说明需保持一致），确保章节层级（`## / ###`）、表格结构与配置步骤 1:1 对齐。

## 仓库工程规范

- `packages/ui/src/<component>/` 保留 `props.ts`、`index.ts`、`style/`、`__tests__/`，主组件为 PascalCase.tsx。
- 文档和示例沿用对应 Vue 库的位置，扩展名改为 tsx。通用 React 示例站在 UI 包的 docs/。
- 公开 Demo 优先推断类型，需标注时直接描述选项、字段和状态的业务类型。避免导入组件 Props 或用 Props 属性索引为状态取型。
- CSS 类和 token 保留 `mp-` 与 `--mp-`；`.less` / `.css` 样式以同级 Vue 仓库（`maple-design-mobile`）为唯一上游来源，通过 `pnpm sync:styles` 按相对路径 1:1 同步，禁止在 React 侧单独新增或修改 `.less`/`.css`。
- 容器、列表、单元格与表单组件改动必须遵守跨端水平对齐与容器显式 `flush` 零耦合契约（表面容器 `16px` 基准线、带正文内边距容器统一支持 `flush` 清零正文内边距、流式容器 `0px` 对称边距、`editMode="popup"` 零水平内缩，严禁跨组件负外边距选择器，详见同级 `design-ui/standards/layout-alignment.md` 及 `packages/ui/docs/style-topics/alignment.zh-CN.md`）。
- React API 独立维护；slot → ReactNode，事件 → onXxx，原生根节点通过 ref 暴露。不得机械复制 Vue 的 install、指令或 PropType。
- shared 存放纯函数和契约；use 存放 React hooks；cli 存放构建工具。私有支持包会打进 UI 产物，禁止发布产物依赖本地兄弟仓库。
- 新组件先补行为测试、示例与文档，再加入入口；检查键盘、禁用、加载、清理、SSR 与 StrictMode。
- `pnpm quality` 执行类型检查、测试、库构建、文档构建和产物消费检查。
- `pnpm check:styles` 在离线独立模式下双向校验 `packages/ui/src/**/*.{less,css}` 与 `scripts/quality/style-sources.json` 的文件集合及 SHA-256；通过 `pnpm sync:styles` 从 Vue 上游同步样式并更新清单，禁止手动篡改或掩盖本地漂移。

- 构建、CI 与发布与 Vue 产品线完全独立，禁止任何构建或校验脚本在运行/发布期读取兄弟 Vue 仓库。
- `pnpm check:packages` 检查包名后缀、目录和依赖边界；新增包必须通过此门禁。

React 工具使用同级 design-ui-react 的 @sparknest/*-react 包；禁止使用 design-ui 的 -vue 工具。构建前按 README 安装独立工具仓库。
