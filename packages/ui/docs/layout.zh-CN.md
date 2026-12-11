# 布局与反馈

```tsx
import { useState } from 'react';

export default function Example() {
  const [loading, setLoading] = useState(false);
  return (
    <section>
      <MpSpace size="sm" split="·">
        <MpBadge content={12}>消息</MpBadge>
        <button type="button" onClick={() => setLoading(value => !value)}>
          {loading ? '显示内容' : '显示占位'}
        </button>
      </MpSpace>
      <MpDivider description="消息" />
      <MpSkeleton loading={loading} rows={2} title>
        <p>你有 12 条消息。</p>
      </MpSkeleton>
    </section>
  );
}
```
