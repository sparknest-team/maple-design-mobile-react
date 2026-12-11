import { useState } from "react";

export default function DeliverySettings() {
  const [alternate, setAlternate] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <div>
        <MpButton size="sm" variant="outline" onClick={() => setAlternate(value => !value)}>
          切换提示文案
        </MpButton>
      </div>
      <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": { "common.close": alternate ? "收起通知" : "关闭通知" } }}>
        <MpAlert closable>配送通知</MpAlert>
      </MpLocaleProvider>
    </MpSpace>
  );
}
