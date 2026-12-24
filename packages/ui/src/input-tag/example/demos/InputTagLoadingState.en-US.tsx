import { useState } from "react";

export default function InputTagLoadingState() {
  const [loading, setLoading] = useState(true);
  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={16}>
      <MpForm layout="vertical">
        <MpFormItem label="Loading">
          <MpSwitch value={loading} aria-label="Loading" onValueChange={(value) => setLoading(Boolean(value))} />
        </MpFormItem>
      </MpForm>
      <MpInputTag aria-label="Controlled loading tags" loading={loading} defaultValue={["Example"]} />
      <p style={{ margin: 0 }}>
        Set the loading state explicitly. Returning a Promise from an event listener does not trigger loading automatically.
      </p>
    </MpSpace>
  );
}
