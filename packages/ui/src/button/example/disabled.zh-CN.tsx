import { useState } from "react";

export default function ButtonDisabled() {
  const [clicks, setClicks] = useState(0);

  return (
    <>
      {" "}
      <MpSpace wrap size="12px">
        <MpButton disabled onClick={() => setClicks((n) => n + 1)}>
          禁用按钮
        </MpButton>
        <MpButton
          component="a"
          href="#blocked-button-link"
          disabled
          onClick={() => setClicks((n) => n + 1)}
        >
          禁用链接
        </MpButton>
        <MpButton
          component="a"
          href="#blocked-button-link"
          loading
          onClick={() => setClicks((n) => n + 1)}
        >
          加载中的链接
        </MpButton>
      </MpSpace>
      <p aria-live="polite">拦截的点击次数：{clicks}</p>
    </>
  );
}
