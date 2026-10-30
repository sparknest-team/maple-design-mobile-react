# Maple Design Mobile React

React + TypeScript + Less，pnpm monorepo。对应 Vue 仓库的目录结构是迁移参照，React 的状态、事件、ref 与生命周期按 React 约定实现。

- `packages/maple-ui/src/<component>/` 保留 `props.ts`、`index.ts`、`style/`、`__tests__/`，主组件为 PascalCase.tsx。
- 文档和示例沿用对应 Vue 库的位置，扩展名改为 tsx。通用 React 示例站在 UI 包的 docs/。
- CSS 类和 token 保留 `mp-` 与 `--mp-`；以 Vue 样式和中立设计契约为基准。
- 公共 API 的值域、默认值和行为应对齐 Vue；slot → ReactNode，事件 → onXxx，原生根节点通过 ref 暴露。不得机械复制 Vue 的 install、指令或 PropType。
- shared 存放纯函数和契约；use 存放 React hooks；cli 存放构建工具。私有支持包会打进 UI 产物，禁止发布产物依赖本地兄弟仓库。
- 新组件先补行为测试、示例与文档，再加入入口；检查键盘、禁用、加载、清理、SSR 与 StrictMode。
- `pnpm quality` 执行类型检查、测试、库构建、文档构建和产物消费检查。
- `pnpm check:styles` 校验迁移样式的来源哈希；确需更新时显式更新来源清单，禁止自动掩盖漂移。
