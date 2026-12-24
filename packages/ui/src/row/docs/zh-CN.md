# Row

将列放进 24 栏栅格。

```tsx
import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <MpCheckbox checked={plain} onValueChange={next => setPlain(next === true)}>
        使用普通布局
      </MpCheckbox>
      <MpRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <MpCol span={24} md={8}>
          <label>取件人<MpInput editMode="direct" /></label>
        </MpCol>
        <MpCol span={24} md={16}>
          <label>配送备注<MpInput editMode="direct" /></label>
        </MpCol>
      </MpRow>
    </section>
  );
}
```

| 属性 | 说明 |
| --- | --- |
| `gutter` | 两轴默认各 16px。传数值或断点对象只设置水平间距，传数组可依次设置水平和垂直间距。间距为有限的非负像素值。 |
| `align` | 交叉轴对齐，可选 start（默认）、center、end、stretch。 |
| `justify` | 主轴对齐，可选 start（默认）、center、end、space-around、space-between。 |
| `wrap` | 默认允许列换行，设为 false 可保持单行。 |
| `div` | 将本行及其列切换为普通 div，保留子节点和输入状态。嵌套行独立控制布局。 |

断点最小宽度（px）

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

包根和组件子路径均导出 `Row`、`_RowComponent` 和 `rowProps`。使用 `Row.setPropsDefaults` 设置默认属性，ref 指向实际渲染的 div。

公开类型包括 `RowProps`, `RowGutter`, `RowAlign`, `RowJustify`, `RowInstance`。
