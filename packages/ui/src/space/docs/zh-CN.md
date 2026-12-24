# 间距 Space

- [排列与间距](../example/demos/SpaceLayout.zh-CN.tsx)

用一致的间距排列相关控件。对子项排序时，为每一项提供稳定的 key，即可保留输入框草稿。

```tsx
import { useState } from "react";

export default function DeliverySteps() {
  const [steps, setSteps] = useState(['备货', '检查', '发货']);
  return <section>
    <MpButton htmlType="button" onClick={() => setSteps(previous => [...previous].reverse())}>反转顺序</MpButton>
    <MpSpace wrap size={[8, 16]} split={<span aria-hidden="true">·</span>}>
      {steps.map(step => <label key={step}>{step}<MpInput editMode="direct" style={{ width: 96 }} /></label>)}
    </MpSpace>
  </section>;
}
```

| 属性 | 用法 |
| --- | --- |
| `size` | 默认 md。支持 xs 至 xl 的预设、非负像素数、CSS 长度，也可按行间距、列间距传入一对长度。 |
| `direction`、`align`、`justify` | 默认横排。横排时交叉轴默认 center，竖排时默认 stretch。主轴默认 flex-start。 |
| `block`、`wrap` | 默认占满可用宽度。将 block 设为 false 可使用行内布局。开启 wrap 后，各组可换行。 |
| `split` | 相邻子项之间的 React 节点，换行时跟随前一项。空 Fragment 或纯空白不会生成分隔符。 |
