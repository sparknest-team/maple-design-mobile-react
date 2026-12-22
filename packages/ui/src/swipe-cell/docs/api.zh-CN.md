## API

从 `@maple-design/ui-react/swipe-cell` 导入 `SwipeCell` 及公开类型 `SwipeCellProps`、`SwipeCellSide`、`SwipeCellPosition`、`SwipeCellBeforeCloseArgs`、`SwipeCellInstance`。按需加载样式时导入 `@maple-design/ui-react/swipe-cell/style`。

### SwipeCell Props

滑动手势由发起滑动的起始触点独占结算；其他无关触点释放或取消时，当前滑动继续保持活动状态。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 单元格业务标识，透传给 `onOpen`、`onClose` 与 `beforeClose` 守卫。 | `string \| number` | `''` |
| `leftWidth` | 物理左侧操作区宽度（支持像素数字或数字字符串，`'auto'` 自动测量实际内容宽度）。 | `number \| string` | `'auto'` |
| `rightWidth` | 物理右侧操作区宽度（支持像素数字或数字字符串，`'auto'` 自动测量实际内容宽度）。 | `number \| string` | `'auto'` |
| `loading` | 加载期间暂停打开与关闭过渡操作。 | `boolean` | `false` |
| `disabled` | 是否禁用横向滑动手势。 | `boolean` | `false` |
| `stopPropagation` | 是否阻止已处理的横向触摸移动事件继续向上冒泡。 | `boolean` | `false` |
| `beforeClose` | 关闭前拦截守卫，接收 `{ name, position, event }`；返回 `false` 或解析为 `false` 的 Promise 可拒绝关闭。 | `(args: SwipeCellBeforeCloseArgs) => boolean \| void \| Promise<boolean \| void>` | - |

### SwipeCell Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 单元格主内容区域。 |
| `left` | `ReactNode` | 物理左侧滑出操作区内容。 |
| `right` | `ReactNode` | 物理右侧滑出操作区内容。 |

### SwipeCell Events

`SwipeCellSide` 为 `'left' | 'right'`；`SwipeCellPosition` 为 `'left' | 'right' | 'cell' | 'outside'`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(position: SwipeCellPosition) => void` | 点击主单元格（`'cell'`）或物理左右侧操作区时触发。 |
| `onOpen` | `(args: { name: string \| number; position: SwipeCellSide }) => void` | 左/右侧操作区完全展开后触发。 |
| `onClose` | `(args: { name: string \| number; position: SwipeCellPosition }) => void` | 关闭请求获守卫放行并收起后触发，携带单元格标识与触发关闭的位置。 |
| `onGuardError` | `(error: unknown, position: SwipeCellPosition) => void` | `beforeClose` 守卫抛出异常或 Promise 被拒绝时触发，报告原始错误与关闭位置。 |

### SwipeCell Methods

通过 `ref` 获取 `SwipeCellInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(side: 'left' \| 'right') => void` | 以编程方式请求展开物理左侧或右侧操作区。 |
| `close` | `() => Promise<void>` | 经由同一个 `beforeClose` 守卫请求收起操作区。 |

## Types

```ts
import {
  SwipeCell,
  type SwipeCellBeforeCloseArgs,
  type SwipeCellInstance,
  type SwipeCellPosition,
  type SwipeCellProps,
  type SwipeCellSide,
} from '@maple-design/ui-react'
```

```ts
export type SwipeCellSide = "left" | "right"
export type SwipeCellPosition = SwipeCellSide | "cell" | "outside"
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-swipe-cell-background-color` | `transparent` | `background` |
| `--mp-swipe-cell-transition` | `transform 0.2s ease` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-swipe-cell-background-color: transparent;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
