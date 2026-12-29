Maple Design Mobile React（`@maple-design/ui-react`）是基于 React 18 / 19、TypeScript 与 Less 构建的移动端组件库，由孟帅、吴甲明维护。作为桌面端组件库 [Cedar Design Web React](https://cedar.show/react/zh-CN/) 的移动端同构伙伴，两端对齐组件 API、交互语义与四层 Design Token。

## 核心特性

- **双端同构**：与 Cedar React 对齐组件公共属性、回调约定、空值语义与主题变量
- **触控原生交互**：针对移动视口、手势滑动、滚轮选择器、底部浮层与安全区专门优化
- **现代按需组合**：基于标准 `package.json` `"exports"` 子路径导出，配套 Resolver 与原子化 CSS 预设
- **四层主题系统**：统一的 `--mp-sys-*` 语义角色、品牌预设（`Themes.default` / `Themes.firefly`）、`Themes.fromSeed` 种子生成与局部 `<ThemeProvider>`
- **完整双语与无障碍**：内置中英等 6 套语言包、RTL 双向阅读布局支持与严格 TypeScript 类型定义
- **AI 原生文档资产**：随文档站发布 `llms.txt`、独立可编译 TSX 示例与 MCP 工具服务

## Cedar × Maple，同构的两端

桌面高密度中后台使用 [Cedar Design Web React](https://cedar.show/react/zh-CN/)，移动端 H5、混合 WebView 与跨端触控应用使用 [Maple Design Mobile React](/zh-CN/)。统一的 API 约定与语义 Token 让组件使用经验和品牌主题在两端无缝延续，同时保留桌面原位交互与移动弹层触控各自的原生体验。

## 安装

```sh
pnpm add @maple-design/ui-react @maple-design/icons-react
```

## 项目配套包

| 包名 | 用途 |
| --- | --- |
| `@maple-design/ui-react` | 核心移动端 React 组件库与主题变量 |
| `@maple-design/icons-react` | 独立按需 Tree-Shaking 的 SVG React 图标组件 |
| `@maple-design/resolver-react` | `unplugin-auto-import` 组件与图标自动按需解析器 |
| `@maple-design/preset-unocss-react` | 带 `mp-` 前缀的 UnoCSS 原子化预设 |
| `@maple-design/preset-tailwindcss-react` | 带 `mp-` / `mp:` 前缀的 Tailwind CSS v3 / v4 预设 |
| `@maple-design/touch-emulator-react` | 桌面浏览器鼠标拖拽转单指 `touch` 事件模拟器 |

## 贡献者

- 孟帅
- 吴甲明

## 开源协议

MIT。
