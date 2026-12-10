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
    <label>
      <input type="checkbox" checked={offline} onChange={event => setOffline(event.currentTarget.checked)} />
      Simulate service outage
    </label>
    <MpForm ref={form} model={model}>
      <MpForm.Item field="code" label="Project code" feedback validateTrigger={[]}
        rules={check}>
        <MpInput value={model.code} readOnly />
      </MpForm.Item>
    </MpForm>
    <button type="button" onClick={() => {
      form.current?.setFields({ code: { message: "Project code already in use" } });
      setStatus("");
    }}>Set server error</button>
    <button type="button" onClick={async () => {
      const instance = form.current;
      if (!instance) return;
      setStatus("Checking");
      try {
        const errors = await instance.validateField("code");
        setStatus(errors ? "Project code failed validation" : "Validation passed");
      } catch {
        setStatus("Validation service unavailable");
      }
    }}>Validate project code</button>
    <p role="status">{status}</p>
  </section>;
}
