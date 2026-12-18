import { useEffect, useRef, useState } from "react";
export default function InputFormFeedback() {
  const [account, setAccount] = useState("");
  const [status, setStatus] = useState<"validating" | "danger" | "success">();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function validate() {
    clearTimeout(timer.current);
    setStatus("validating");
    timer.current = setTimeout(
      () => setStatus(account.trim() ? "success" : "danger"),
      500,
    );
  }
  return (
    <MpForm model={{ account }}>
      <MpFormItem
        field="account"
        label="账户"
        feedback
        validateStatus={status}
        help={status === "danger" ? "请输入账户后重试" : undefined}
      >
        <MpInput
          value={account}
          onValueChange={(next) => setAccount(next ?? "")}
          placeholder="请输入账户"
          clearable
        />
      </MpFormItem>
      <MpButton
        status="primary"
        loading={status === "validating"}
        onClick={validate}
      >
        模拟异步校验
      </MpButton>
    </MpForm>
  );
}
