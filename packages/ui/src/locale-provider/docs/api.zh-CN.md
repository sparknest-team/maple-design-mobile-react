## API

从 `@maple-design/ui-react/locale-provider` 导入 `LocaleProvider`、`LocaleProviderProps` 和 `LocaleProviderInstance`。

### LocaleProvider Props

按 `locale` 语言代码在 `messages` 中匹配对应词典（命中的词典键名同时标识后代组件读取到的当前语言）；局部词典缺失的条目会先向上查找外层嵌套的 `LocaleProvider`，最终回退至全局 `Locale` 语言包。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `locale` | 当前局部作用域选用的语言代码。 | `string` | `"zh-CN"` |
| `messages` | 以语言代码为键的局部词典映射表。 | `Record<string, Partial<Message>>` | - |
| `dir` | 设置包裹容器及后代 Portal 浮层的阅读方向（从左到右或从右到左）。 | `"ltr" \| "rtl"` | - |
| `tag` | 包裹容器渲染的元素标签。 | `ElementType` | `"div"` |

### LocaleProvider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 共享该局部语言与方向配置的子组件树。 |

### LocaleProvider Methods

`ref`（类型 `LocaleProviderInstance`）指向包裹容器根部原生 `HTMLElement`。

## Types

```ts
import {
  LocaleProvider,
  type LocaleProviderInstance,
  type LocaleProviderProps,
} from '@maple-design/ui-react'
```

```ts
export type LocaleProviderInstance = HTMLElement
```

## 阅读方向

`<LocaleProvider dir="rtl">` 提供独立的阅读方向作用域，与 `locale` 语言配置互不耦合。省略 `dir` 时自动继承上层方向；可通过嵌套 `<LocaleProvider dir="ltr">` 或原生 DOM `dir` 容器在局部子树中覆盖。通过 Portal 挂载到外部容器的 `Popup` 与浮层仍会保留调用处作用域的阅读方向。物理 `left` / `right` 方位取值及媒体内容保持原有物理语义。

位于原生 `dir="auto"` 或 `<bdi>` 容器内的控件会跟随浏览器计算出的文本方向。当输入框作为弹层参考元素时，键入文字会动态同步弹层方向；若脚本直接赋值修改 `input.value` 或 `textarea.value`，共享轮询定时器会在随后的检查周期同步方向。若封闭 `ShadowRoot` 在内部 `<slot>` 上设置了方向，请在传入插槽的宿主子元素上同步设置原生 `dir`。

### 语言回退与作用域

`messages` 以语言代码为键映射到 `Partial<Message>` 语言包，`locale` 用于匹配当前层的目标语言包。每个词条按“本层选中语言包的自有属性 → 最近父级 `LocaleProvider` → 当前全局 `Locale`”依次查找；缺包、缺词及 `null` / `undefined` 会继续向上回退，显式空字符串 `""` 则原样保留。`Message` 同时包含普通文案与日历月份、星期等结构化字典，并非扁平纯字符串映射；可从 `@maple-design/ui-react` 或 `@maple-design/ui-react/locale` 导入 `type { Message }`。

仅设置 `dir` 不会清空既有语言文案；嵌套的局部 `messages` 语言包可只覆盖部分词条。声明式组件通过 React Context 继承调用处作用域，跨越 Portal 渲染也不会丢失。直接创建独立 React 根节点的命令式函数服务（如 `Dialog.open`、`Message(...)`、`showActionSheet`）不会自动接入页面组件树中的 `LocaleProvider`，请通过对应服务的上下文包装选项（如 `contextWrapper`）或全局 `Locale` 配置语言。该组件无专属回调事件或命令式实例方法。

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
