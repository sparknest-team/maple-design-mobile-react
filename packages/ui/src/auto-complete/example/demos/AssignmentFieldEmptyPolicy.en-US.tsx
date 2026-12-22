import { useState } from "react";

const unassigned = "Unassigned";
const emptyTextValues = ["", unassigned];
const emptyCodes = ["", "000000"];

export default function AssignmentFieldEmptyPolicy() {
  const [destination, setDestination] = useState<string | null>(unassigned);
  const [note, setNote] = useState<string | null>(unassigned);
  const [code, setCode] = useState<string | null>("000000");
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="Delivery field empty values">
      <MpForm model={{ destination, note, code }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <MpForm.Item field="destination" label="Delivery destination" required validateTrigger={[]}>
          <MpAutoComplete aria-label="Delivery destination" value={destination} onValueChange={setDestination}
            editMode="direct" options={["North depot"]} emptyValues={emptyTextValues} />
        </MpForm.Item>
        <MpForm.Item field="note" label="Delivery note" required validateTrigger={[]}>
          <MpMention aria-label="Delivery note" value={note} onValueChange={setNote}
            editMode="direct" options={["Courier"]} emptyValues={emptyTextValues} />
        </MpForm.Item>
        <MpForm.Item field="code" label="Pickup code" required validateTrigger={[]}>
          <MpVerificationCode aria-label="Pickup code" value={code} onValueChange={setCode}
            editMode="direct" emptyValues={emptyCodes} />
        </MpForm.Item>
        <MpButton htmlType="submit">Save delivery details</MpButton>
      </MpForm>
      <p>Save status <output>{saved ? "Saved" : "Pending"}</output></p>
    </section>
  );
}
