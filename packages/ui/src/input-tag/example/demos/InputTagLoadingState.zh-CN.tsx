import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function InputTagLoadingState() {
  const [busy, setBusy] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={16}>
        <MpForm layout="vertical">
          <MpForm.Item label="加载状态">
            <MpSwitch value={busy} aria-label="加载状态" onValueChange={value => setBusy(Boolean(value))} />
          </MpForm.Item>
        </MpForm>
        <MpInputTag
          aria-label="加载中的配送标签"
          loading={busy}
          loadingMode="line"
          placeholder="加载时仍可输入草稿"
          defaultValue={["当前标签"]}
        />
      </MpSpace>
    </MpLocaleProvider>
  );
}
