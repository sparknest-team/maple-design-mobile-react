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
        placeholder="Enter text"
      />
      <MpInput
        value={numberValue}
        onValueChange={(next) => setNumberValue(next ?? "")}
        type="number"
        placeholder="Enter a number"
      />
      <MpInput
        value={telValue}
        onValueChange={(next) => setTelValue(next ?? "")}
        type="tel"
        placeholder="Enter phone number"
      />
      <MpInput
        value={emailValue}
        onValueChange={(next) => setEmailValue(next ?? "")}
        type="email"
        placeholder="Enter your email"
      />
      <MpInput
        value={passwordValue}
        onValueChange={(next) => setPasswordValue(next ?? "")}
        type="password"
        placeholder="Enter password"
      />
    </MpSpace>
  );
}
