## API

通过 `@maple-design/ui-react/lazy` 导入 `Lazy`、`useLazyRef` 及相关类型。

### Lazy Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 需要懒加载的目标图片 URL（必填）。 | `string` | - |
| `target` | 省略时将图片写入宿主 `<img>` 的 `src`；传入 `"background-image"` 时作为宿主元素的 CSS 背景图加载。 | `"background-image"` | - |

### Lazy Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | 渲染函数（必填），将接收到的 callback `ref` 挂载至目标图片或背景容器元素上。 |

### Lazy Hooks

| API | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useLazyRef` | `<T extends HTMLElement = HTMLElement>(src: string, target?: "background-image") => (node: T \| null) => void` | 以 Hook 形式直接获取与 `Lazy` 组件一致的懒加载绑定 callback `ref`。 |
| `Lazy.configure` | `(options: LazyOptions) => void` | 全局配置懒加载运行时的 `loading` 占位图、`error` 失败图、`attempt` 最大尝试次数（包含首次请求）、`throttleWait` 节流间隔、`filter` URL 过滤器及监听 `events` 列表。 |

## Types

```ts
import {
  Lazy,
  useLazyRef,
  configureLazy,
  defaultLazyOptions,
  imageCache,
  PIXEL,
  type LazyContext,
  type LazyHTMLElement,
  type LazyInstance,
  type LazyOptions,
  type LazyProps,
  type LazyState,
} from '@maple-design/ui-react'
```

| 类型 | 说明 |
| --- | --- |
| `LazyProps` | `Lazy` 组件属性接口类型。 |
| `LazyOptions` | `Lazy.configure` 全局配置项类型。 |
| `LazyInstance` | `Lazy` 组件对象类型。 |

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
