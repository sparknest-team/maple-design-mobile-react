# FormDetails

在控件下方显示错误及补充说明。需要自定义补充内容时，可以传入子元素。

```tsx
import { useState } from "react";

export default function OrderNote() {
  const [note, setNote] = useState("");
  return (
    <section>
      <MpInput
        aria-label="订单备注"
        placeholder="订单备注"
        value={note}
        onValueChange={(value) => setNote(value ?? "")}
      />
      <MpFormDetails
        errorMessage={note.length > 12 ? "请将备注控制在 12 个字符以内。" : ""}
        extraMessage={`${note.length} / 12`}
      />
    </section>
  );
}
```

从包根入口或组件子路径导入 `formDetailsProps` 可读取两项消息的默认值（均为空字符串）。可用 `FormDetails.setPropsDefaults` 配置独立使用的组件。
