## API

从 `@maple-design/ui-react/watermark` 导入 `Watermark` 及类型 `WatermarkProps`、`WatermarkInstance`、`WatermarkFont`、`WatermarkError`，按需加载样式时导入 `@maple-design/ui-react/watermark/style`。`Watermark` 在内容上方叠加指针事件可穿透的装饰水印层，根 `div` 接收其余原生 HTML 属性。

### Watermark Props

`WatermarkFont` 支持配置 `color`（省略时使用 `--mp-watermark-content-color`）、`fontFamily`（默认 `'sans-serif'`）、`fontStyle`、`fontWeight`、`fontSize`（默认 `16`）、`textAlign`（默认居中 `'center'`）与 `lineHeight`（默认为字号乘 `1.4` 后四舍五入取整）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `content` | 单行水印文本或多行文本字符串数组；当 `image` 加载失败时也作为文字回退内容。 | `string \| string[]` | - |
| `image` | 水印图片 URL；与 `content` 同时传入时优先绘制图片。 | `string` | - |
| `width` | 单个水印图案像素宽度；省略时根据文本或图片自动测量计算。 | `number` | - |
| `height` | 单个水印图案像素高度；省略时根据文本或图片自动测量计算。 | `number` | - |
| `gap` | 水平与垂直方向相邻水印之间的像素间距 `[gapX, gapY]`。 | `[number, number]` | `[90, 90]` |
| `offset` | 水印平铺起点的水平与垂直像素偏移量。 | `[number, number]` | `[gapX / 2, gapY / 2]` |
| `rotate` | 水印旋转角度（单位：度）。 | `number` | `-22` |
| `alpha` | 水印整体不透明度（范围 `0` 至 `1`）。 | `number` | `1` |
| `grayscale` | 图片水印是否转为灰度绘制。 | `boolean` | `false` |
| `font` | 文字水印的字体、字号、颜色、字重、对齐与行高配置对象。 | `WatermarkFont` | - |
| `zIndex` | 水印覆盖层的 `z-index` 层级。 | `number` | `6` |
| `repeat` | 是否在容器内重复平铺水印图案。 | `boolean` | `true` |
| `staggered` | 相邻行水印是否交错偏移平铺。 | `boolean` | `true` |
| `fullscreen` | 是否将水印层挂载到所属文档的 `body` 并覆盖整个视口。 | `boolean` | `false` |
| `antiTamper` | 防篡改保护：水印层节点被移除或受监听属性被修改时自动重绘恢复。 | `boolean` | `true` |

### Watermark Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被水印层覆盖的页面或区域内容。 |

### Watermark Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | 图片加载或画布绘制失败时触发，`payload` 包含错误来源 `source`（`'image' \| 'canvas'`）与原始 `error`。 |

### Watermark Methods

通过 `ref` 获取 `WatermarkInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | 按当前最新属性与主题变量重新绘制水印层。 |

## Types

```ts
import {
  Watermark,
  type WatermarkError,
  type WatermarkExpose,
  type WatermarkFont,
  type WatermarkInstance,
  type WatermarkProps,
} from '@maple-design/ui-react'
```

```ts
export type WatermarkInstance = WatermarkExpose
```

## CSS Variables

水印颜色取自组件计算后的 CSS 变量；组件及其当前祖先的 `class` 或 `style` 改变导致颜色变化时会自动重绘。通过 CSSOM、媒体查询等无法观察到的变化，以及移动到新祖先后，可调用 `redraw()` 更新。`anti-tamper` 仅恢复受管水印层的移除及 class/style 修改，不能作为安全防护。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-watermark-content-color` | `rgba(0, 0, 0, 0.15)` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-watermark-content-color: rgba(0, 0, 0, 0.15);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
