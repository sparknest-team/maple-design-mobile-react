## 链接 API

从 `@maple-design/ui-react/link` 导入 `Link`，从 `@maple-design/ui-react/link/style` 导入样式。

### 属性

处于 `disabled` 或 `loading` 状态期间，链接不会执行导航跳转或触发 `onClick` 回调，会自动移出顺序 `Tab` 焦点（`tabIndex={-1}`）并临时移除生效的 `href` / `target` / `rel` 跳转属性，待恢复可用后重新生效。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `href` | `string` | - | 链接导航目标 URL。 |
| `target` | `AnchorHTMLAttributes<HTMLAnchorElement>["target"]` | - | 原生浏览上下文目标（如 `"_blank"`）。 |
| `rel` | `string` | - | 原生链接关系属性（如 `"noopener noreferrer"`）。 |
| `download` | `AnchorHTMLAttributes<HTMLAnchorElement>["download"]` | - | 原生下载文件名或开关属性，透传至底层 `<a>` 元素。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 链接字号与图标尺寸。 |
| `status` | `SemanticStatus` | `"default"` | 语义颜色状态。 |
| `underline` | `"always" \| "hover" \| "none"` | `"none"` | 下划线展示策略。 |
| `hoverable` | `boolean` | `false` | 悬停时是否显示底色背景反馈。 |
| `loading` | `boolean` | `false` | 是否显示前置旋转加载图标并阻塞导航激活。 |
| `disabled` | `boolean` | `false` | 是否禁用链接并阻塞导航激活。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `boolean \| ReactNode` | 传 `true` 显示内置链接装饰图标，或传入自定义前置装饰图标节点。 |
| `children` | `ReactNode` | 链接文本或内嵌内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | 链接在非禁用、非加载状态下被点击激活时触发。 |

### 实例引用

`ref`（类型 `LinkInstance`）指向底层原生 `HTMLAnchorElement`。
