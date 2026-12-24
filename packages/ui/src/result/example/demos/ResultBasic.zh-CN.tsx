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
      title={"结果：" + status}
      subtitle="本地状态预览"
      extra={
        <>
          <MpSpace wrap>
            <MpButton
              status="primary"
              onClick={() => setIndex((index + 1) % statuses.length)}
            >
              下一状态
            </MpButton>
            <MpButton onClick={() => setIndex(0)}>重置状态</MpButton>
          </MpSpace>
          <p aria-live="polite">当前状态：{status}</p>
        </>
      }
    />
  );
}
