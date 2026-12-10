import { useState } from "react";

const feedbackMessages = {
  applied: "Applied the onsite handling template.",
  cleared: "Cleared the onsite section; skill level remains unchanged.",
};

export default function FormSectionActions() {
  const [model, setModel] = useState({ sop: "", safety: "", points: "", skill: "L3" });
  const [feedback, setFeedback] = useState<"" | "applied" | "cleared">("");

  function applyTemplate() {
    setModel((prev) => ({
      ...prev,
      sop: "Standard onsite verification SOP",
      safety: "Read the onsite safety instructions and verify operating conditions first.",
      points: "Check each item on the onsite checklist and record the results.",
    }));
    setFeedback("applied");
  }

  function clearSection() {
    setModel((prev) => ({ ...prev, sop: "", safety: "", points: "" }));
    setFeedback("cleared");
  }

  return (
    <div>
      <MpForm itemDivider model={model} layout="horizontal" labelColFlex="7rem" editMode="direct">
        <MpSection
          showMarker
          title="Onsite handling"
          description="Use template fills this section; Clear resets it while leaving the outside skill level unchanged."
          extra={
            <MpSpace size="sm" wrap>
              <MpButton variant="text" size="sm" onClick={applyTemplate}>
                Use template
              </MpButton>
              <MpButton variant="text" size="sm" onClick={clearSection}>
                Clear
              </MpButton>
            </MpSpace>
          }
        >
          <MpFormItem field="sop" label="Onsite SOP">
            <MpInput
              value={model.sop}
              onValueChange={(v) => setModel((prev) => ({ ...prev, sop: v ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="safety" label="Safety notice">
            <MpTextarea
              value={model.safety}
              maxLength={200}
              showWordLimit
              onValueChange={(v) => setModel((prev) => ({ ...prev, safety: v ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="points" label="Key points">
            <MpTextarea
              value={model.points}
              maxLength={200}
              showWordLimit
              onValueChange={(v) => setModel((prev) => ({ ...prev, points: v ?? "" }))}
            />
          </MpFormItem>
        </MpSection>
        <MpDivider />
        <MpFormItem editMode="popup" field="skill" label="Skill level">
          <MpInput
            value={model.skill}
            onValueChange={(v) => setModel((prev) => ({ ...prev, skill: v ?? "" }))}
          />
        </MpFormItem>
      </MpForm>
      {feedback && <p role="status">{feedbackMessages[feedback]}</p>}
    </div>
  );
}
