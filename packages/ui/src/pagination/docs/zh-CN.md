# 订单分页

```tsx
import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const orders = Array.from({ length: 23 }, (_, i) => `订单 ${i + 1}`);

export default function OrderPages() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const start = (page - 1) * size;
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="订单列表">
        <ol start={start + 1}>
          {orders.slice(start, start + size).map(order => <li key={order}>{order}</li>)}
        </ol>
        <MpPagination total={orders.length} modelValue={page} pageSize={size}
          pageSizeOptions={[5, 10]} onChange={setPage} onPageSizeChange={setSize}
          showPageSize showJumper showTotal />
      </section>
    </MpLocaleProvider>
  );
}
```
