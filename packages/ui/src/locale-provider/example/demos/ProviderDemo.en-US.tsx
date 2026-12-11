import { useState } from "react";

export default function DeliverySettings() {
  const [alternate, setAlternate] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <div>
        <MpButton size="sm" variant="outline" onClick={() => setAlternate(value => !value)}>
          Change message
        </MpButton>
      </div>
      <MpLocaleProvider locale="en-US" messages={{ "en-US": { "common.close": alternate ? "Dismiss notice" : "Close notice" } }}>
        <MpAlert closable>Delivery notifications</MpAlert>
      </MpLocaleProvider>
    </MpSpace>
  );
}
