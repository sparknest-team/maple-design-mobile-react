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
  return <section>
    <label>Result status <select value={status} onChange={event => setStatus(event.target.value as ResultStatus)}>
      {resultStatuses.map(value => <option value={value} key={value}>{titles[value]}</option>)}
    </select></label>
    <MpResult status={status} title={titles[status]} imageSize={88}
      extra={<button type="button" onClick={() => setStatus("success")}>Show saved result</button>}/>
  </section>;
}
```

[API reference](api.en-US.md)
