# Maple Design Mobile React

React + TypeScript + Less，pnpm monorepo。目录使用职责名，所有包名（含私有包）使用 -react 后缀，React 的状态、事件、ref 与生命周期按 React 约定实现。

- `packages/ui/src/<component>/` 保留 `props.ts`、`index.ts`、`style/`、`__tests__/`，主组件为 PascalCase.tsx。
- 文档和示例沿用对应 Vue 库的位置，扩展名改为 tsx。通用 React 示例站在 UI 包的 docs/。
- 公开 Demo 优先推断类型，需标注时直接描述选项、字段和状态的业务类型。避免导入组件 Props 或用 Props 属性索引为状态取型。
- CSS 类和 token 保留 `mp-` 与 `--mp-`；样式与 token 在本 React 产品线独立维护，不引用 Vue 的样式或契约包。
- React API 独立维护；slot → ReactNode，事件 → onXxx，原生根节点通过 ref 暴露。不得机械复制 Vue 的 install、指令或 PropType。
- shared 存放纯函数和契约；use 存放 React hooks；cli 存放构建工具。私有支持包会打进 UI 产物，禁止发布产物依赖本地兄弟仓库。
- 新组件先补行为测试、示例与文档，再加入入口；检查键盘、禁用、加载、清理、SSR 与 StrictMode。
- `pnpm quality` 执行类型检查、测试、库构建、文档构建和产物消费检查。
- `pnpm check:styles` 校验迁移样式的来源哈希；确需更新时显式更新来源清单，禁止自动掩盖漂移。

- 源码、样式、token、构建、preset 和 shared 与 Vue 产品线完全独立。历史来源只记录 provenance，不建立跨框架构建或校验依赖。
- `pnpm check:packages` 检查包名后缀、目录和依赖边界；新增包必须通过此门禁。

React 工具使用同级 design-ui-react 的 @sparknest/*-react 包；禁止使用 design-ui 的 -vue 工具。构建前按 README 安装独立工具仓库。
