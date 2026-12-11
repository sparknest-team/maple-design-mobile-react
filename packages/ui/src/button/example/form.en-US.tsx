import { useState } from "react";

export default function ButtonForm() {
  const [value, setValue] = useState("Editable");
  const [submissions, setSubmissions] = useState(0);
  const [event, setEvent] = useState("Use Tab or Enter");

  return (
    <>
      <MpForm
        onSubmit={() => setSubmissions((n) => n + 1)}
        onReset={() => setValue("Editable")}
        style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
      >
        <MpInput
          value={value}
          onValueChange={(next) => setValue(next ?? "")}
          aria-label="Example field"
          placeholder="Example field"
          style={{ width: "100%", maxWidth: 280 }}
        />
        <MpButton htmlType="submit">Submit</MpButton>
        <MpButton htmlType="reset">Reset</MpButton>
        <MpButton focusable={false}>Skip Tab</MpButton>
        <MpButton
          onFocus={() => setEvent("focus")}
          onBlur={() => setEvent("blur")}
          onClick={() => setEvent("click")}
        >
          Event target
        </MpButton>
      </MpForm>
      <p aria-live="polite">
        Submissions: {submissions}; {event}
      </p>
    </>
  );
}
