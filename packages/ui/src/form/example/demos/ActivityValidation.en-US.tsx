import { Activity, useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const budget = { general: "", project: "" };

export default function ActivityValidation() {
  const form = useRef<FormInstance>(null);
  const [visible, setVisible] = useState(true);

  return (
    <section>
      <MpSpace wrap>
        <MpButton size="sm" onClick={() => setVisible(value => !value)}>{visible ? "Hide project budget" : "Show project budget"}</MpButton>
        <MpButton size="sm" onClick={() => form.current?.setFields({
          general: { message: "Enter the general budget." },
          project: { message: "Enter a purpose for the project budget." },
        })}>Set initial errors</MpButton>
        <MpButton size="sm" onClick={() => form.current?.setFields({
          project: { message: "The project budget exceeds the limit." },
        })}>Update project budget error</MpButton>
        <MpButton size="sm" onClick={() => form.current?.clearValidate()}>Clear validation</MpButton>
      </MpSpace>
      <MpForm ref={form} model={budget} layout="vertical">
        <MpForm.Item label="Budget review">
          <MpForm.Item field="general" noStyle>
            <MpInput aria-label="General budget" placeholder="General budget" />
          </MpForm.Item>
          <Activity mode={visible ? "visible" : "hidden"}>
            <MpForm.Item field="project" noStyle>
              <MpInput aria-label="Project budget" placeholder="Project budget" />
            </MpForm.Item>
          </Activity>
        </MpForm.Item>
      </MpForm>
    </section>
  );
}
