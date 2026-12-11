import { useState } from "react";
const statuses = [
  "info",
  "success",
  "warning",
  "danger",
  "question",
  "empty",
] as const;
export default function ResultBasic() {
  const [index, setIndex] = useState(0);
  const status = statuses[index];
  return (
    <MpResult
      data-demo-result
      status={status}
      title={"Result: " + status}
      subtitle="Local state preview"
      extra={
        <>
          {" "}
          <MpSpace wrap>
            <MpButton
              status="primary"
              onClick={() => setIndex((index + 1) % statuses.length)}
            >
              Next status
            </MpButton>
            <MpButton onClick={() => setIndex(0)}>Reset status</MpButton>
          </MpSpace>
          <p aria-live="polite">Current status: {status}</p>{" "}
        </>
      }
    />
  );
}
