import { useState } from "react";

export default function DeliverySpeed() {
  const [submitted, setSubmitted] = useState("");
  return <form onSubmit={event => {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get("delivery-speed") ?? ""));
  }}>
    <MpRadio.Group aria-label="配送速度" name="delivery-speed" defaultValue="standard">
      <MpRadio required value="standard">标准配送</MpRadio>
      <MpRadio value="express">加急配送</MpRadio>
    </MpRadio.Group>
    <MpButton htmlType="submit">保存配送方式</MpButton>
    <output>{submitted}</output>
  </form>;
}
