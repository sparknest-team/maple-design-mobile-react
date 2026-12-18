# Maple Design Mobile React

重写架构以同级 design-ui-react 仓库的 `architecture/repository-design.md` 为准。

Maple Design Mobile 的独立 React 实现。组件公开入口与验收记录见 [React 组件重写进度](docs/REWRITE-PROGRESS.md)。

业务页面可直接写 `<MpSelect />`，由构建工具按需引入组件和样式。见 [Vite、Webpack 和 Rsbuild 自动导入配置](packages/resolver/README.md)。

## 安装

```sh
pnpm add @maple-design/ui-react
```

## 开发

```sh
pnpm install
pnpm dev
pnpm quality
```

## 本地打包与使用

```sh
pnpm build:lib
cd packages/ui
pnpm pack
```

在消费项目安装生成的 tgz，再使用：

```tsx
import { Button } from "@maple-design/ui-react";
// 如果应用需要统一浏览器默认样式，在组件样式之前导入。
import "@maple-design/ui-react/reset.css";
import "@maple-design/ui-react/style.css";

export default function App() {
  return (
    <Button status="primary" onClick={() => alert("saved")}>
      保存
    </Button>
  );
}
```

安装包已分别在 React 18.3.1 和 19.2.0 消费项目验证类型、ESM/CJS、服务端渲染及构建，详见[兼容性验证](docs/VALIDATION.md)。

## 目录

```text
packages/
  ui/           # 组件、类型、样式、测试、文档与示例站
  icons/        # 独立 React 图标包
  shared/       # 纯工具和公共枚举，私有并随 UI 打包
  use/          # React hooks，私有并随 UI 打包
  cli/          # 构建工具，私有
scripts/quality/          # 来源与产物消费检查
docs/practices/           # 架构、迁移规则与后续计划
```

组件目录按职责组织。UI 与图标为公开包，shared、use 和 cli 为本库私有支持包；各包均使用 -react 后缀。

## 当前范围

截至 2026-12-07，Vue 注册的 99 个公开入口组均有 React 源码、根导出及公开子路径。ButtonGroup、InputPassword 等子组件按所属入口组统计。逐项源码、测试和双语示例清单见[源码覆盖盘点](docs/SOURCE-COVERAGE.md)，行为与视觉的验收记录见[重写进度](docs/REWRITE-PROGRESS.md)。

- 组件包含基础、布局、表单、日期时间、数据展示、导航与反馈等入口。
- 文档站提供交互示例、可复制源码、亮暗主题、LTR/RTL 和 API。
- 工程提供 ESM/CJS、独立声明、全量及按需样式、React 交互测试、SSR 和安装包消费检查。

组件源码、样式和 token 在本 React 产品线独立维护。历史迁移来源和本地样式基线记录在 `scripts/quality/style-sources.json`。

组件迁移进度见 [MIGRATION.md](docs/MIGRATION.md)。同仓库的 `changeset-release/main` 版本 PR 合并到 main 后，Publish 工作流运行完整质量检查并发布 UI 安装包。npm 侧须为该仓库的 `publish.yml` 配置可信发布。预发布版本使用对应的预发布标签。

Input family: Input、InputPassword、InputGroup、InputGroupLabel；文档入口 `/#input`。支持直接输入、Form 上下文与弹层编辑。

包名、目录与框架边界见 [React 仓库设计](../design-ui-react/architecture/repository-design.md)，实际依赖由 pnpm check:packages 校验。

## React 工具仓库

先克隆同级私有仓库 `sparknest-team/design-ui-react`，执行 `pnpm --dir ../design-ui-react install`。本仓库 `pnpm install` 通过 overrides 链接 React 构建和预览工具，工具仓库 install 的 prepare 自动构建预览包，修改工具后可运行 pnpm build:tools。Vue 的 design-ui 不参加此构建。CI 的跨仓库 checkout 需要具备 design-ui-react 内容读取权限的 `DESIGN_UI_TOKEN` secret。
