import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <MpForm readPretty={reading}>
      <MpInput.Group>
        <MpInput.GroupLabel>Access phrase</MpInput.GroupLabel>
        <MpInput.Password aria-label="Access phrase" defaultValue="demo-pass" defaultVisibility />
      </MpInput.Group>
    </MpForm>
    <button type="button" onClick={() => setReading(!reading)}>{reading ? "Return to editing" : "View read mode"}</button>
  </>;
}
