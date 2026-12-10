import { useState } from "react";

const feedbackMessages = {
  applied: "已引用现场处置模板。",
  cleared: "已清空现场处置，技能等级保持不变。",
};

export default function FormSectionActions() {
  const [model, setModel] = useState({ sop: "", safety: "", points: "", skill: "L3" });
  const [feedback, setFeedback] = useState<"" | "applied" | "cleared">("");

  function applyTemplate() {
    setModel((prev) => ({
      ...prev,
      sop: "现场核验标准 SOP",
      safety: "请先阅读现场安全说明，确认作业条件。",
      points: "按现场处置清单逐项核验，并记录处理结果。",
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
          title="现场处置"
          description="引用模板填充本分区；清空后，分区外的技能等级保持不变。"
          extra={
            <MpSpace size="sm" wrap>
              <MpButton variant="text" size="sm" onClick={applyTemplate}>
                引用模板
              </MpButton>
              <MpButton variant="text" size="sm" onClick={clearSection}>
                清空
              </MpButton>
            </MpSpace>
          }
        >
          <MpFormItem field="sop" label="现场处置SOP">
            <MpInput
              value={model.sop}
              onValueChange={(v) => setModel((prev) => ({ ...prev, sop: v ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="safety" label="安全须知">
            <MpTextarea
              value={model.safety}
              maxLength={200}
              showWordLimit
              onValueChange={(v) => setModel((prev) => ({ ...prev, safety: v ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="points" label="处置要点">
            <MpTextarea
              value={model.points}
              maxLength={200}
              showWordLimit
              onValueChange={(v) => setModel((prev) => ({ ...prev, points: v ?? "" }))}
            />
          </MpFormItem>
        </MpSection>
        <MpDivider />
        <MpFormItem editMode="popup" field="skill" label="技能等级">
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
