# VSCode 插件

仓库内置了面向 TSX / JSX 工程的 **Maple React** VS Code 插件（`maple-vscode-extension-react`，位于 `packages/vscode-extension`），提供组件标签智能补全、导出来源悬停卡片以及一键发送代码片段到 Playground 预览。

## 核心特性

- **TSX / JSX 组件标签补全**：在 `.tsx` 与 `.jsx` 文件中输入 `<` 时自动提示全部 `@maple-design/ui-react` 组件（含 `Mp` 前缀别名与标准公开子路径）。
- **悬停导出信息卡片**：将鼠标悬停在组件标识符上，直接查看对应的导出符号与标准子路径（如 `Button · @maple-design/ui-react/button`）。
- **一键跳转文档与 Playground**：支持从命令面板直接打开在线文档站或 Playground，也可框选任意 TSX 代码片段通过右键菜单发送到 Playground 实时预览。

## 本地构建与启用

在组件库工作区根目录生成最新组件补全目录并启动调试宿主：

```sh
pnpm --filter maple-vscode-extension-react build
```

生成 `packages/vscode-extension/catalog.json` 后，可在 VS Code 中打开 `packages/vscode-extension` 目录启动 **Extension Development Host**，或打包为 `.vsix` 安装到本地编辑器。

## 命令与配置项

### 命令面板与右键菜单

| 命令 ID | 标题 | 说明 |
| --- | --- | --- |
| `maple-react.openDocumentation` | `Maple React: Open documentation` | 在外部浏览器打开已配置的 Maple React 文档地址 |
| `maple-react.openPlayground` | `Maple React: Open playground` | 打开 Maple React Playground |
| `maple-react.openSelection` | `Maple React: Open selection in playground` | 编辑器选中文本后右键触发，将代码片段带入 Playground |

### VS Code 设置项

在 `settings.json` 中可按团队环境自定义文档与本地或线上 Playground 地址：

```json
{
  "maple-react.documentationUrl": "https://maple.show/react/",
  "maple-react.playgroundUrl": "http://127.0.0.1:5173/"
}
```

需要让 AI 编码助手（Cursor、Claude Code、VS Code Copilot、Windsurf）直接检索最新组件 API 与可独立编译的 TSX 示例时，推荐同时配合 [MCP 接入](doc:guide/mcp) 与 [Skill 与团队规则](doc:guide/skills)。
