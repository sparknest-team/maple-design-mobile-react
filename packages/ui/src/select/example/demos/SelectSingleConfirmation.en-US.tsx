import { useState } from "react";

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

export default function SelectSingleConfirmation() {
  const [immediate, setImmediate] = useState("a");
  const [confirmed, setConfirmed] = useState("a");
  return (
    <MpSpace direction="column">
      <p>Choose and apply: {immediate}</p>
      <MpSelect
        aria-label="Choose and apply"
        value={immediate}
        options={options}
        editMode="popup"
        onValueChange={next => setImmediate(typeof next === "string" ? next : "")}
      />
      <p>Confirm before applying: {confirmed}</p>
      <MpSelect
        aria-label="Confirm before applying"
        value={confirmed}
        options={options}
        editMode="popup"
        needConfirm
        onValueChange={next => setConfirmed(typeof next === "string" ? next : "")}
      />
    </MpSpace>
  );
}
