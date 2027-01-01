## API

推荐从 `@maple-design/ui-react/locale/<lang>` 单语种子路径按需导入内置语言包（或从 `@maple-design/ui-react/locale` 导入 `Locale`、各内置语言包及词典管理方法）。

组件库内置导出 `zhCN`、`enUS`、`zhTW`、`zhHK`、`jaJP` 和 `faIR` 六套语言包（分别对应 `@maple-design/ui-react/locale/zh-CN`、`en-US`、`zh-TW`、`zh-HK`、`ja-JP`、`fa-IR` 子路径）；单组件默认仅内置自身的简体中文文案切片，聚合入口初始默认已注册并选中简体中文（`"zh-CN"`）。如需仅为局部子树切换组件文案与阅读方向，请使用 `LocaleProvider`。

### Locale Methods

以下方法与只读属性既可直接具名导入，也可通过默认导出的 `Locale` 对象访问：

| API | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `add` | `(lang: string, message: Partial<Message>) => void` | 注册一套可供全局切换的语言词典。 |
| `use` | `(lang: string) => void` | 将指定已注册语言设为当前全局活动词典，所有已挂载的消费组件会自动响应更新。 |
| `merge` | `(lang: string, message: Partial<Message>) => void` | 向已注册的指定语言词典增量合并条目，并同时将该语言设为当前活动词典。 |
| `t` | `(id: string) => unknown` | 读取当前全局活动词典中对应键的原始值；条目不存在时返回 `undefined`。 |
| `messages` | `Record<string, Partial<Message>>` | 读取当前已注册的全部全局词典映射。 |
| `currentMessage` | `Partial<Message>` | 读取当前选中的全局活动词典对象。 |
| `useLocale` | `<T extends object = Message>() => LocaleStore<T>` | 为调用组件创建独立的局部词典仓库并自动订阅其状态更新。 |

## Types

```ts
import {
  zhCN,
  enUS,
  zhTW,
  zhHK,
  jaJP,
  faIR,
  messages,
  currentMessage,
  useCurrentMessage,
  useLocale,
  Locale,
} from '@maple-design/ui-react'

import {
  type Message,
} from '@maple-design/ui-react/locale'
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
