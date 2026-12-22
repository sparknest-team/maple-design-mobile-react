import { useCallback, useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const model = { code: "OPS-01" };

export default function RetryFieldValidation() {
  const form = useRef<FormInstance>(null);
  const [offline, setOffline] = useState(true);
  const [status, setStatus] = useState("");

  const check = useCallback(async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (offline) throw new Error("校验服务暂不可用");
    return true;
  }, [offline]);

  return <section aria-label="重试字段校验">
    <MpCheckbox checked={offline} onValueChange={next => setOffline(next === true)}>
      模拟服务不可用
    </MpCheckbox>
    <MpForm ref={form} model={model}>
      <MpForm.Item field="code" label="项目编号" feedback validateTrigger={[]}
        rules={check}>
        <MpInput value={model.code} readOnly />
      </MpForm.Item>
    </MpForm>
    <MpSpace wrap>
      <MpButton size="sm" onClick={() => {
        form.current?.setFields({ code: { message: "项目编号已被占用" } });
        setStatus("");
      }}>写入服务端错误</MpButton>
      <MpButton size="sm" onClick={async () => {
        const instance = form.current;
        if (!instance) return;
        setStatus("正在校验");
        try {
          const errors = await instance.validateField("code");
          setStatus(errors ? "项目编号未通过校验" : "校验通过");
        } catch {
          setStatus("校验服务暂不可用");
        }
      }}>校验项目编号</MpButton>
    </MpSpace>
    <p role="status">{status}</p>
  </section>;
}
