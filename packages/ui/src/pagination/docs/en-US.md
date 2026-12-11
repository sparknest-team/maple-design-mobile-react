# Order pagination

```tsx
import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const orders = Array.from({ length: 23 }, (_, i) => `Order ${i + 1}`);

export default function OrderPages() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  const start = (page - 1) * size;
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Order list">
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
