import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <MpForm readPretty={reading}>
      <MpInput.Group>
        <MpInput.GroupLabel>访问口令</MpInput.GroupLabel>
        <MpInput.Password aria-label="访问口令" defaultValue="demo-pass" defaultVisibility />
      </MpInput.Group>
    </MpForm>
    <button type="button" onClick={() => setReading(!reading)}>{reading ? "返回编辑" : "查看只读结果"}</button>
  </>;
}
