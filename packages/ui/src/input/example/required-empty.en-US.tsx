import { useState } from "react";

export default function RequiredInput() {
  const [code, setCode] = useState<string | null>("A01");
  const [popup, setPopup] = useState(false);
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Required input with a custom empty value">
      <label>
        <input type="checkbox" checked={popup} onChange={event => setPopup(event.target.checked)} />
        Edit in a popup
      </label>
      <MpForm model={{ code }} emptyValues={[""]} onSubmitSuccess={() => setSaved(code ?? "")}>
        <MpForm.Item label="Pickup code" field="code" required validateTrigger={[]}>
          <MpInput aria-label="Pickup code" value={code} onValueChange={setCode} editMode={popup ? "popup" : "direct"}
            clearable emptyValue="unassigned" emptyValues={["", "unassigned"]} />
        </MpForm.Item>
        <button type="submit">Save pickup code</button>
      </MpForm>
      <p>Current model <output>{code}</output></p>
      <p>Saved <output>{saved}</output></p>
    </section>
  );
}
