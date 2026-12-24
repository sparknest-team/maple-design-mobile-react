import { useState } from "react";

export default function InputTagLoadingState() {
  const [loading, setLoading] = useState(true);
  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={16}>
      <MpForm layout="vertical">
        <MpFormItem label="加载状态">
          <MpSwitch value={loading} aria-label="加载状态" onValueChange={(value) => setLoading(Boolean(value))} />
        </MpFormItem>
      </MpForm>
      <MpInputTag aria-label="受控加载标签" loading={loading} defaultValue={["示例"]} />
      <p style={{ margin: 0 }}>通过 loading 显式控制等待展示，普通事件返回 Promise 不会自动加载。</p>
    </MpSpace>
  );
}
