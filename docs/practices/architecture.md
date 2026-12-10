# React 架构与目录对应

保留 Vue 仓库的根目录 → packages → UI 包 → src → component 的组织方式。组件的实现、props、样式、测试、示例和文档位置保持对应。

React 网站先采用 UI 包内 Vite + React 的独立运行入口。站点独立构建、运行和发布，不依赖 Vue 文档站或 design-ui 的 Vue 预览组件。

原始 Less 独立复制，逐文件哈希记录实际来源（Vue 工作树可能存在未提交变更）。构建只读本仓库文件。本产品线独立维护主题、CSS 与 token；不得抽取供 Vue/React 共用的运行时或样式包。来源哈希仅记录初次复制的历史 provenance，本地修改后可以独立更新自己的基线。

shared/use/cli 是独立职责的私有工作区包，UI 构建打包 shared/use；npm 包没有 workspace 或 link 依赖。API 和样式都可以通过 UI 包直接消费。

公共 JS 入口不隐式加载 CSS，支持 SSR；显式 `style.css` 与 `button/style` 为样式入口。交互入口保留 use client，库不打入 React 本体。

Button 的加载动画当前为内部渲染依赖，未把整个 Loading 组件计为迁移完成。ButtonGroup 与 Button 一起完成以验证上下文继承。

React 构建核心与示例预览分别依赖 `@sparknest/ui-build-react`、`@sparknest/ui-doc-preview-react`，位于同级独立仓库 design-ui-react。品牌构建清单留在本库 packages/cli；React 样式与 token 不由 Vue 同步。
