import { useState } from "react";

const options = [{ label: "North depot", value: "north" }];
const emptyTextValues = ["", "unassigned"];

export default function FieldEmptyPolicy() {
  const [location, setLocation] = useState("unassigned");
  const [note, setNote] = useState<string | null | undefined>("unassigned");
  const [amount, setAmount] = useState<number | null | undefined>(0);
  const [query, setQuery] = useState<string | null | undefined>("unassigned");
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Form field empty-value overrides">
      <MpForm model={{ location, note, amount, query }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([location, note, amount, query].join(" / "))}>
        <MpForm.Item field="location" label="Pickup point" required validateTrigger={[]}>
          <MpSelect options={options} value={location} onValueChange={next => setLocation(typeof next === "string" ? next : "")} editMode="direct"
            emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </MpForm.Item>
        <MpForm.Item field="note" label="Pickup note" required validateTrigger={[]}>
          <MpTextarea value={note} onValueChange={setNote} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </MpForm.Item>
        <MpForm.Item field="amount" label="Parcel count" required validateTrigger={[]}>
          <MpInputNumber value={amount} onValueChange={setAmount} min={0} emptyValues={[0]} emptyValue={0} clearable />
        </MpForm.Item>
        <MpForm.Item field="query" label="Search term" required validateTrigger={[]}>
          <MpSearch value={query} onValueChange={setQuery} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </MpForm.Item>
        <MpSpace wrap>
          <MpButton size="sm" onClick={() => {
            setLocation("north"); setNote("Call on arrival"); setAmount(2); setQuery("North");
          }}>Fill in defaults</MpButton>
          <MpButton size="sm" onClick={() => {
            setLocation("unassigned"); setNote("unassigned"); setAmount(0); setQuery("unassigned"); setSaved("");
          }}>Set empty values</MpButton>
          <MpButton size="sm" htmlType="submit">Save pickup details</MpButton>
        </MpSpace>
      </MpForm>
      <p>Saved pickup details <output>{saved}</output></p>
    </section>
  );
}
