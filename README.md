# Maple Design Mobile React

Maple Design Mobile 的独立 React 实现。当前为 Button / ButtonGroup 和 Input family alpha，尚未发布 npm。

## 开发

```sh
pnpm install
pnpm dev
pnpm quality
```

## 本地打包与使用

```sh
pnpm build:lib
cd packages/maple-ui
pnpm pack
```

在消费项目安装生成的 tgz，再使用：

```tsx
import { Button } from "@maple-design/react";
import "@maple-design/react/style.css";

export default function App() {
  return (
    <Button status="primary" onClick={() => alert("saved")}>
      保存
    </Button>
  );
}
```

React 18.3.1 / 19 为 peer dependency，目前本地验收使用 React 19；React 18 需要补独立兼容性回归后再确认。

## 目录

```text
packages/
  maple-ui/           # 组件、类型、样式、测试、文档与示例站
  maple-shared/       # 纯工具和公共枚举，私有并随 UI 打包
  maple-use/          # React hooks，私有并随 UI 打包
  maple-cli/          # 构建工具，私有
scripts/quality/          # 来源与产物消费检查
docs/practices/           # 架构、迁移规则与后续计划
```

与 Vue 库保持相同的仓库层级和组件目录。图标 React 包、preset 和编辑器扩展在真正迁移时加入，当前没有空壳包。

## 当前范围

- Button：八种语义色、四种变体、五档尺寸、三种加载布局、五种加载动画、图标、链接、禁用、水波、原生属性和 ref。
- ButtonGroup：配置继承、显式覆盖、横向/纵向布局。
- 文档站：交互示例、源码、亮暗主题、LTR/RTL、API 与接入说明。
- 工程：ESM/CJS、声明文件、CSS 入口、按需 Button 子路径、单测、SSR 检查、消费构建检查和 GitHub CI。

样式来自对应 Vue 库本地工作树，来源提交和逐文件哈希见 `scripts/quality/style-sources.json`。不依赖 Vue 运行时，不要求安装同级仓库。

组件迁移进度见 [MIGRATION.md](docs/MIGRATION.md)。目前没有 npm 自动发布或网站线上部署。

Input family: Input、InputPassword、InputGroup、InputGroupLabel；文档入口 `/#input`。当前仅直接输入模式，尚未接入 Form 上下文或弹窗编辑。
