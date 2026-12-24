# Col

在 Row 内设置列宽、起始侧偏移和显示顺序。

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
| `span` | 占用 0 至 24 个整数栏位，默认 24，取 0 时隐藏。 |
| `offset` | 起始侧的偏移栏数，可取 0 至 24 的整数；随书写方向改变。 |
| `order` | 控制显示顺序，支持正整数、零和负整数。 |
| `xs, sm, md, lg, xl, xxl` | 可传栏数，或含可选 span、offset、order 的对象。配置自对应断点起生效，直到被较大断点覆盖。 |
| `flex` | 非负数设置增长系数，100px 等长度设置固定基准宽度，也支持 CSS flex 字符串。偏移、排序和响应式显隐仍生效。 |

断点最小宽度（px）

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

包根和组件子路径均导出 `Col`、`_ColComponent` 和 `colProps`。使用 `Col.setPropsDefaults` 设置默认属性，ref 指向实际渲染的 div。

公开类型包括 `ColProps`, `ColBreakpoint`, `ColSizeDescriptor`, `ColFlex`, `ColInstance`。
