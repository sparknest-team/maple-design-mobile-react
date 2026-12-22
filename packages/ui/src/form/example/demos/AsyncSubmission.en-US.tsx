import { useMemo, useState } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

const available: FormRule = async value => {
  await new Promise(resolve => setTimeout(resolve, value === "A-10" ? 1200 : 100));
  return value === "A-10" ? "This code is already in use." : true;
};

export default function AsyncSubmission() {
  const [code, setCode] = useState("A-10");
  const [result, setResult] = useState("");
  const [allowCode, setAllowCode] = useState(false);
  const [ruleSource] = useState(() => {
    const rules: FormRule[] = [available];
    return { rules, allow: () => { rules[0] = () => true; } };
  });
  const model = useMemo(() => ({ code }), [code]);
  return <MpForm layout="vertical" model={model}
    onSubmitSuccess={values => setResult(String(values.code))}
    onSubmitFailed={({ errors }) => setResult(errors.code?.message ?? "")}>
    <p>Submit A-10, then select Allow A-10 while validation is pending. The previous result is discarded. Submit again to use the new rule.</p>
    <MpForm.Item field="code" label="Depot code" rules={ruleSource.rules} validateTrigger={[]} feedback>
      <MpInput value={code} onValueChange={next => setCode(next ?? "")} />
    </MpForm.Item>
    <MpSpace wrap>
      <MpButton htmlType="submit">Submit code</MpButton>
      <MpButton disabled={allowCode} onClick={() => {
        ruleSource.allow();
        setAllowCode(true);
      }}>Allow A-10</MpButton>
    </MpSpace>
    <output aria-label="Latest submission result">{result || "—"}</output>
  </MpForm>;
}
