import { useMemo, useState } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

const available: FormRule = async value => {
  await new Promise(resolve => setTimeout(resolve, value === "A-10" ? 1200 : 100));
  return value === "A-10" ? "该编号已使用。" : true;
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
    <p>提交 A-10 后，在校验结束前点击「允许使用 A-10」。旧结果会被丢弃，再次提交将采用新规则。</p>
    <MpForm.Item field="code" label="站点编号" rules={ruleSource.rules} validateTrigger={[]} feedback>
      <MpInput value={code} onValueChange={next => setCode(next ?? "")} />
    </MpForm.Item>
    <MpSpace wrap>
      <MpButton htmlType="submit">提交编号</MpButton>
      <MpButton disabled={allowCode} onClick={() => {
        ruleSource.allow();
        setAllowCode(true);
      }}>允许使用 A-10</MpButton>
    </MpSpace>
    <output aria-label="最后一次提交结果">{result || "—"}</output>
  </MpForm>;
}
