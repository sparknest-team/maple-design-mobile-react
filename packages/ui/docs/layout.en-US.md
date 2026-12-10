# Layout and feedback

```tsx
import { useState } from 'react';

export default function Example() {
  const [loading, setLoading] = useState(false);
  return (
    <section>
      <MpSpace size="sm" split="·">
        <MpBadge content={12}>Messages</MpBadge>
        <button type="button" onClick={() => setLoading(value => !value)}>
          {loading ? 'Show content' : 'Show placeholder'}
        </button>
      </MpSpace>
      <MpDivider description="Messages" />
      <MpSkeleton loading={loading} rows={2} title>
        <p>You have 12 messages.</p>
      </MpSkeleton>
    </section>
  );
}
```
