## Watermark API

从 `@maple-design/ui-react/watermark` 导入 `Watermark` 及类型 `WatermarkProps`、`WatermarkInstance`、`WatermarkFont`、`WatermarkError`，按需加载样式时导入 `@maple-design/ui-react/watermark/style`。`Watermark` 在内容上方叠加指针事件可穿透的装饰水印层，根 `div` 接收其余原生 HTML 属性。

### 属性

`WatermarkFont` 支持配置 `color`（省略时使用 `--mp-watermark-content-color`）、`fontFamily`（默认 `'sans-serif'`）、`fontStyle`、`fontWeight`、`fontSize`（默认 `16`）、`textAlign`（默认居中 `'center'`）与 `lineHeight`（默认为字号乘 `1.4` 后四舍五入取整）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `string \| string[]` | - | 单行水印文本或多行文本字符串数组；当 `image` 加载失败时也作为文字回退内容。 |
| `image` | `string` | - | 水印图片 URL；与 `content` 同时传入时优先绘制图片。 |
| `width` | `number` | - | 单个水印图案像素宽度；省略时根据文本或图片自动测量计算。 |
| `height` | `number` | - | 单个水印图案像素高度；省略时根据文本或图片自动测量计算。 |
| `gap` | `[number, number]` | `[90, 90]` | 水平与垂直方向相邻水印之间的像素间距 `[gapX, gapY]`。 |
| `offset` | `[number, number]` | `[gapX / 2, gapY / 2]` | 水印平铺起点的水平与垂直像素偏移量。 |
| `rotate` | `number` | `-22` | 水印旋转角度（单位：度）。 |
| `alpha` | `number` | `1` | 水印整体不透明度（范围 `0` 至 `1`）。 |
| `grayscale` | `boolean` | `false` | 图片水印是否转为灰度绘制。 |
| `font` | `WatermarkFont` | - | 文字水印的字体、字号、颜色、字重、对齐与行高配置对象。 |
| `zIndex` | `number` | `6` | 水印覆盖层的 `z-index` 层级。 |
| `repeat` | `boolean` | `true` | 是否在容器内重复平铺水印图案。 |
| `staggered` | `boolean` | `true` | 相邻行水印是否交错偏移平铺。 |
| `fullscreen` | `boolean` | `false` | 是否将水印层挂载到所属文档的 `body` 并覆盖整个视口。 |
| `antiTamper` | `boolean` | `true` | 防篡改保护：水印层节点被移除或受监听属性被修改时自动重绘恢复。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被水印层覆盖的页面或区域内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | 图片加载或画布绘制失败时触发，`payload` 包含错误来源 `source`（`'image' \| 'canvas'`）与原始 `error`。 |

### 实例方法

通过 `ref` 获取 `WatermarkInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | 按当前最新属性与主题变量重新绘制水印层。 |
