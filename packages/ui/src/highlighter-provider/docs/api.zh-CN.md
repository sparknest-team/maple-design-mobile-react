## API

通过 `@maple-design/ui-react/highlighter-provider` 导入 `HighlighterProvider`、`HighlighterProviderProps` 和 `HighlighterProviderInstance`。

### HighlighterProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `highlighter` | 为后代 `Code` 组件注入代码高亮器实例，`codeToHtml` 支持同步返回 HTML 字符串或返回 Promise。 | `{ codeToHtml: (code: string, options: { lang: string; theme: string }) => string \| Promise<string> }` | - |
| `theme` | 后代 `Code` 组件默认使用的主题名称；`Code` 自身显式传入的 `theme` 优先级更高。 | `string` | - |
| `tag` | Provider 容器渲染的根 HTML 元素标签名。 | `string` | `"div"` |

### HighlighterProvider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 共享该高亮器上下文的子组件树。 |

### HighlighterProvider Methods

`ref`（类型 `HighlighterProviderInstance`）指向 Provider 根部原生 `HTMLElement`。

## Types

```ts
import {
  HighlighterProvider,
  type CodeToHtmlOptions,
  type Highlighter,
  type HighlighterProviderInstance,
  type HighlighterProviderProps,
} from '@maple-design/ui-react'
```

```ts
export type HighlighterProviderInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
