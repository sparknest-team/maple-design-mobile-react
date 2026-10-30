# Button

React Button 与 Vue 版本保持相同的设计变量、默认值、语义色、尺寸和变体。

```tsx
import { Button, ButtonGroup } from '@maple-design/react'
import '@maple-design/react/style.css'

<Button status="primary" onClick={() => save()}>保存</Button>
<Button component="a" href="/help">帮助</Button>
<ButtonGroup size="sm" disabled><Button disabled={false}>覆盖组禁用</Button></ButtonGroup>
```

## API 对应

- 默认插槽 → children；icon 插槽 → icon: ReactNode。
- click / touchstart → onClick / onTouchStart。
- class → className；style 使用 React CSSProperties；ref 指向原生 button / a。
- 保留 htmlType、component、autofocus 等公共语义；也接受原生 autoFocus。
- 变体 default/text/outline/tonal；尺寸 xs/sm/md/lg/xl；状态 default/primary/secondary/tertiary/info/success/warning/danger。
- 加载模式 default/fill/line；动画 circle/wave/cube/rect/disappear。
- ButtonGroup 支持 status、size、variant、color、textColor、disabled、stacked、vertical、elevation。
- 禁用或加载时拦截点击；链接移除 href 并设置 aria-disabled；加载设置 aria-busy。
- 布局：block、round、stacked；外观：color、textColor、elevation；交互：ripple、focusable。

按需引入：`import { Button } from '@maple-design/react/button'`，样式引入 `@maple-design/react/button/style` 或 `@maple-design/react/button/style.css`。

当前为 alpha；没有实现 Vue 指令接口、全局 Vue 插件配置或 Vue KeepAlive 生命周期。页面无障碍名称由 children 或 aria-label 提供。
