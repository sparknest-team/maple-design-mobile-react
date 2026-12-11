import { useState } from "react";

export default function DeliverySpeed() {
  const [submitted, setSubmitted] = useState("");
  return <form onSubmit={event => {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get("delivery-speed") ?? ""));
  }}>
    <MpRadio.Group aria-label="Delivery speed" name="delivery-speed" defaultValue="standard">
      <MpRadio required value="standard">Standard delivery</MpRadio>
      <MpRadio value="express">Express delivery</MpRadio>
    </MpRadio.Group>
    <MpButton htmlType="submit">Save delivery method</MpButton>
    <output>{submitted}</output>
  </form>;
}
