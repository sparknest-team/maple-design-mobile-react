# Result

Use a status graphic, title and supporting content to describe an outcome. A custom icon renderer receives the normalized image size.

```tsx
import { useState } from "react";
import { resultStatuses, type ResultStatus } from "@maple-design/ui-react/result";

const titles: Record<ResultStatus, string> = {
  "info": "Information",
  "success": "Saved",
  "warning": "Warning",
  "danger": "Failed",
  "question": "Confirmation required",
  "empty": "No results",
  "403": "Access denied",
  "404": "Page not found",
  "500": "Server error"
};

export default function ResultPreview() {
  const [status, setStatus] = useState<ResultStatus>("success");
  return (
    <section>
      <MpSelect aria-label="Result status" value={status} onValueChange={value => setStatus(value as ResultStatus)}>
        {resultStatuses.map(value => <MpOption value={value} key={value}>{titles[value]}</MpOption>)}
      </MpSelect>
      <MpResult
        status={status}
        title={titles[status]}
        imageSize={88}
        extra={<MpButton htmlType="button" onClick={() => setStatus("success")}>Show saved result</MpButton>}
      />
    </section>
  );
}
```

[API reference](api.en-US.md)
