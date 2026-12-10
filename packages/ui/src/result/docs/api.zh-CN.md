## Result API

从 `@maple-design/ui-react/result` 导入 `Result`、`ResultProps` 和 `ResultInstance`。样式入口为 `@maple-design/ui-react/result/style`。内置图形作为装饰图像渲染；传入自定义 `icon` 时由应用按需提供无障碍名称。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` | 结果状态与对应内置插画类型。 |
| `imageSize` | `number \| string` | - | 内置图形尺寸；数字或整数字符串按 `px` 处理，也支持 CSS 长度。 |
| `animation` | `boolean` | `true` | 是否开启内置状态图形的入场动效。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | 替换内置状态图形的自定义图标或渲染函数；函数参数接收规范化后的 `size`。 |
| `title` | `ReactNode` | 结果页主标题内容。 |
| `subtitle` | `ReactNode` | 结果页补充说明文案内容。 |
| `extra` | `ReactNode` | 操作按钮区域内容。 |
| `children` | `ReactNode` | 下方附加详情正文区域内容。 |

### 实例引用

通过 `ref`（类型 `ResultInstance`）获取结果组件根节点 `HTMLDivElement`。
