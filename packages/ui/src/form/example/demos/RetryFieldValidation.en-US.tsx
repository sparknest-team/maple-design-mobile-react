import { useCallback, useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const model = { code: "OPS-01" };

export default function RetryFieldValidation() {
  const form = useRef<FormInstance>(null);
  const [offline, setOffline] = useState(true);
  const [status, setStatus] = useState("");

  const check = useCallback(async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (offline) throw new Error("Validation service unavailable");
    return true;
  }, [offline]);

  return <section aria-label="Retry field validation">
    <MpCheckbox checked={offline} onValueChange={next => setOffline(next === true)}>
      Simulate service outage
    </MpCheckbox>
    <MpForm ref={form} model={model}>
      <MpForm.Item field="code" label="Project code" feedback validateTrigger={[]}
        rules={check}>
        <MpInput value={model.code} readOnly />
      </MpForm.Item>
    </MpForm>
    <MpSpace wrap>
      <MpButton size="sm" onClick={() => {
        form.current?.setFields({ code: { message: "Project code already in use" } });
        setStatus("");
      }}>Set server error</MpButton>
      <MpButton size="sm" onClick={async () => {
        const instance = form.current;
        if (!instance) return;
        setStatus("Checking");
        try {
          const errors = await instance.validateField("code");
          setStatus(errors ? "Project code failed validation" : "Validation passed");
        } catch {
          setStatus("Validation service unavailable");
        }
      }}>Validate project code</MpButton>
    </MpSpace>
    <p role="status">{status}</p>
  </section>;
}
