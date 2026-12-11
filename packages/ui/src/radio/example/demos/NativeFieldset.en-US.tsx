import { useState } from "react";

export default function NativeFieldset() {
  const [paused, setPaused] = useState(true);
  const [submitted, setSubmitted] = useState("");
  const methods: Record<string, string> = {
    standard: "Standard delivery", pickup: "Pickup", express: "Express courier", scheduled: "Scheduled delivery",
  };
  return <form onSubmit={event => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("method");
    setSubmitted(typeof value === "string" ? methods[value] ?? "" : "");
  }} style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={paused} onValueChange={next => setPaused(next === true)}>Pause express courier</MpCheckbox>
    <MpRadio.Group editMode="direct" name="method" aria-label="Delivery method" defaultValue="standard" orientation="vertical">
      <MpRadio value="standard">Standard delivery</MpRadio>
      <fieldset disabled={paused}>
        <legend><MpRadio value="pickup">Pickup</MpRadio></legend>
        <MpRadio value="express">Express courier</MpRadio>
      </fieldset>
      <MpRadio value="scheduled">Scheduled delivery</MpRadio>
    </MpRadio.Group>
    <MpButton htmlType="submit">Submit delivery method</MpButton>
    <output aria-label="Submitted delivery method">{submitted || "No submission yet"}</output>
  </form>;
}
