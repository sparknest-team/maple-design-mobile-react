import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function InputTagLoadingState() {
  const [busy, setBusy] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={16}>
        <MpForm layout="vertical">
          <MpForm.Item label="Loading">
            <MpSwitch value={busy} aria-label="Loading" onValueChange={value => setBusy(Boolean(value))} />
          </MpForm.Item>
        </MpForm>
        <MpInputTag
          aria-label="Delivery tags with loading"
          loading={busy}
          loadingMode="line"
          placeholder="Type a draft while loading"
          defaultValue={["Current tag"]}
        />
      </MpSpace>
    </MpLocaleProvider>
  );
}
