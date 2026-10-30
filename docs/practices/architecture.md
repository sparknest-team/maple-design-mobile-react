# React 架构与目录对应

保留 Vue 仓库的根目录 → packages → UI 包 → src → component 的组织方式。组件的实现、props、样式、测试、示例和文档位置保持对应。

React 网站先采用 UI 包内 Vite + React 的独立运行入口。后续可以通过 iframe 嵌入已有 Vue 文档站，传递主题、语言和方向。当前没有改动 Vue 站，也没有实现嵌入协议。

原始 Less 独立复制，逐文件哈希记录实际来源（Vue 工作树可能存在未提交变更）。构建只读本仓库文件。后续迁移时先评估提取独立、可版本化的主题包，禁止把 `../Vue仓库` 当作线上运行依赖。

shared/use/cli 是独立职责的私有工作区包，UI 构建打包 shared/use；npm 包没有 workspace 或 link 依赖。API 和样式都可以通过 UI 包直接消费。

公共 JS 入口不隐式加载 CSS，支持 SSR；显式 `style.css` 与 `button/style` 为样式入口。交互入口保留 use client，库不打入 React 本体。

Button 的加载动画当前为内部渲染依赖，未把整个 Loading 组件计为迁移完成。ButtonGroup 与 Button 一起完成以验证上下文继承。
