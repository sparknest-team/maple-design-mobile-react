import { useState } from "react";
export default function DemoTypes() {
  const [textValue, setTextValue] = useState("");
  const [numberValue, setNumberValue] = useState("");
  const [telValue, setTelValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput
        value={textValue}
        onValueChange={(next) => setTextValue(next ?? "")}
        type="text"
        placeholder="请输入文本"
      />
      <MpInput
        value={numberValue}
        onValueChange={(next) => setNumberValue(next ?? "")}
        type="number"
        placeholder="请输入数字"
      />
      <MpInput
        value={telValue}
        onValueChange={(next) => setTelValue(next ?? "")}
        type="tel"
        placeholder="请输入手机号"
      />
      <MpInput
        value={emailValue}
        onValueChange={(next) => setEmailValue(next ?? "")}
        type="email"
        placeholder="请输入邮箱"
      />
      <MpInput
        value={passwordValue}
        onValueChange={(next) => setPasswordValue(next ?? "")}
        type="password"
        placeholder="请输入密码"
      />
    </MpSpace>
  );
}
