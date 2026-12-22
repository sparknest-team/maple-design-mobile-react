## API

从 `@maple-design/ui-react/theme-provider` 导入 `ThemeProvider` 及类型 `ThemeProviderProps`、`ThemeProviderDefaults`、`StyleVars`、`StyleVarName`、`ThemeProviderMode`、`ThemeProviderTheme`、`ThemeProviderInstance`，按需加载样式时导入 `@maple-design/ui-react/theme-provider/style`。

### ThemeProvider Props

`ThemeProvider` 为包裹内容设定局部主题，消费主题上下文并通过 `Portal` 渲染的浮层也会继承这套设置，而页面根节点保留其自身主题。变量名支持完整的 `--mp-` 前缀写法或带 `mp` 库前缀的驼峰写法（如 `mpColorPrimary`），变量值使用带必要单位的 CSS 字符串；要让通过 `Portal` 挂载的浮层读取局部变量，请在来源 `ThemeProvider` 的 `styleVars` 上配置。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `theme` | 指定亮色、暗色或预设变量表；省略时继承外层主题，预设对象可通过 `--mp-color-scheme` 指定明暗模式。 | `'light' \| 'dark' \| StyleVars` | `undefined` |
| `styleVars` | 在继承值之上叠加局部 CSS 变量；显式传 `null` 可撤销当前层的默认覆盖并恢复外层继承值。 | `StyleVars \| null` | `{}` |
| `tag` | 渲染的包裹容器 HTML 标签名称。 | `string` | `'div'` |

### ThemeProvider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 应用局部主题作用域的子树内容。 |

### ThemeProvider Static Methods

调用 `ThemeProvider.setPropsDefaults` 时，`styleVars` 除支持变量映射表或 `null` 外，还支持返回其中任一值的纯工厂函数；每个使用默认值的 `ThemeProvider` 实例会独立求值，实例上显式传入的变量表或 `null` 优先，可通过 `ThemeProvider.setPropsDefaults({ styleVars: undefined })` 重置。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `ThemeProvider.setPropsDefaults` | `(defaults: ThemeProviderDefaults) => void` | 为未显式传参的 `ThemeProvider` 实例配置全局默认属性或 `styleVars` 变量工厂。 |

### ThemeProvider Methods

通过 `ref`（类型 `ThemeProviderInstance`）获取包裹容器渲染出的 `HTMLElement`。

## Types

```ts
import {
  ThemeProvider,
  type StyleVarName,
  type StyleVars,
  type ThemeProviderDefaults,
  type ThemeProviderInstance,
  type ThemeProviderMode,
  type ThemeProviderProps,
  type ThemeProviderTheme,
} from '@maple-design/ui-react'
```

```ts
export type StyleVarName = `--mp-${string}` | `mp${Capitalize<string>}`
export type StyleVars = Record<StyleVarName, string>
export type ThemeProviderMode = "light" | "dark"
export type ThemeProviderTheme = ThemeProviderMode | StyleVars
export type ThemeProviderInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
