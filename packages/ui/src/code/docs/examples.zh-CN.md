代码块组件，用于代码着色。

### 提供语法高亮器

- `Code` 不内置代码着色器，需要通过 `HighlighterProvider` 提供一个实现了 `codeToHtml` 的着色器。
- Shiki 只是推荐方案，并不是组件的强制依赖。项目已经有兼容的着色器时，不需要安装 Shiki。

### 可选：使用 Shiki

如果选择 [Shiki](https://shiki.tmrs.site/)，需要在业务项目中自行安装，例如运行 `pnpm add shiki`。使用 npm 时运行 `npm install shiki`，使用 Yarn 时运行 `yarn add shiki`。[可用主题](https://shiki.tmrs.site/themes)和其他配置请参考 Shiki 文档。

下方示例使用 Shiki，是为了演示如何向 `HighlighterProvider` 注入着色能力，并不表示 `Code` 只能与 Shiki 配合使用。

## 基础示例

### 基本使用

没有着色器或着色失败时显示经过转义的原始代码；异步转换只采用最新结果。转换器返回的 HTML 会直接渲染，请确保其输出可信。`wordWrap` 控制代码溢出时换行；组件不提供业务事件、插槽或公开方法。

<demo src="../example/demos/CodeBasic.zh-CN.tsx"></demo>

## 布局与排列

### 自动换行

设置 `wordWrap` 支持在代码溢出时自动换行。

<demo src="../example/demos/CodeWordWrap.zh-CN.tsx"></demo>
