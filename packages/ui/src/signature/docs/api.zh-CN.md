## Signature API

通过 `@maple-design/ui-react/signature` 导入 `Signature`、`SignatureProps`、`SignatureInstance` 和 `signatureProps`，并加载 `@maple-design/ui-react/signature/style` 使用组件样式。

### 属性

每一笔画由发起触摸的触点独占持有；该触点抬起或笔画取消时触发一次 `onEnd`（仅报告当次交互结束，导出笔迹需另行调用实例 `confirm()`）。通过 React `Activity` 暂停签名板时，正在进行的笔画会立即结束并保留已绘制笔迹，恢复后需重新触摸画布开始下一笔；暂停期间调用保存实例上的 `reset()` 时，画布会在恢复显示时先清空再接受新笔画。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `lineWidth` | `number \| string` | `2` | 签名笔画线条宽度。 |
| `strokeStyle` | `string` | `'currentColor'` | 签名笔画线条颜色。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `dataUrlType` | `'png' \| 'jpg'` | `'png'` | `confirm()` 导出的图片格式：`'png'` 保留透明背景，`'jpg'` 填充白色背景导出 JPEG。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onStart` | `() => void` | 触点按下开始新笔画时触发。 |
| `onSigning` | `() => void` | 触点移动绘制笔画过程中持续触发。 |
| `onEnd` | `() => void` | 持有当前笔画的触点抬起、笔画被取消或绘制中被 `reset()` 中断时触发一次。 |

### 实例方法

通过 `ref` 获取 `SignatureInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `reset` | `() => void` | 清空已有签名；若当前有正在进行的笔画，会先清空画布再触发 `onEnd`。 |
| `confirm` | `() => string \| undefined` | 导出当前签名的图片 Data URL；空白画布返回空字符串 `''`，画布尚未挂载或不可用时返回 `undefined`。 |
