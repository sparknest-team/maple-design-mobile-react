## LocaleProvider API

从 `@maple-design/ui-react/locale-provider` 导入 `LocaleProvider`、`LocaleProviderProps` 和 `LocaleProviderInstance`。

### 属性

按 `locale` 语言代码在 `messages` 中匹配对应词典（命中的词典键名同时标识后代组件读取到的当前语言）；局部词典缺失的条目会先向上查找外层嵌套的 `LocaleProvider`，最终回退至全局 `Locale` 语言包。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `locale` | `string` | `"zh-CN"` | 当前局部作用域选用的语言代码。 |
| `messages` | `Record<string, Partial<Message>>` | - | 以语言代码为键的局部词典映射表。 |
| `dir` | `"ltr" \| "rtl"` | - | 设置包裹容器及后代 Portal 浮层的阅读方向（从左到右或从右到左）。 |
| `tag` | `ElementType` | `"div"` | 包裹容器渲染的元素标签。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 共享该局部语言与方向配置的子组件树。 |

### 实例引用

`ref`（类型 `LocaleProviderInstance`）指向包裹容器根部原生 `HTMLElement`。
