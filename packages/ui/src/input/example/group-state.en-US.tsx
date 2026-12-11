import { useState } from "react";
export default function DemoGroupState() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [domain, setDomain] = useState("example");
  const [first, setFirst] = useState("Inherited state");
  const [password, setPassword] = useState("CedarMaple");
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace>
        <MpButton
          variant="outline"
          onClick={() => setDisabled((current) => !current)}
        >
          {disabled ? "Enable group" : "Disable group"}
        </MpButton>
        <MpButton
          variant="outline"
          onClick={() => setReadonly((current) => !current)}
        >
          {readonly ? "Allow editing" : "Make group readonly"}
        </MpButton>
      </MpSpace>
      <MpInputGroup
        variant="outline"
        disabled={disabled}
        readOnly={readonly}
        hint={false}
      >
        <MpInputGroupLabel>https://</MpInputGroupLabel>
        <MpInput
          value={domain}
          onValueChange={(next) => setDomain(next ?? "")}
          placeholder="Domain"
          clearable
        />
        <MpInputGroupLabel>.com</MpInputGroupLabel>
      </MpInputGroup>
      <MpInputGroup
        variant="filled"
        disabled={disabled}
        readOnly={readonly}
        hint={false}
      >
        <MpInput
          value={first}
          onValueChange={(next) => setFirst(next ?? "")}
          placeholder="Inherit group state"
          clearable
        />
        <MpInput
          defaultValue="Independent override"
          disabled={false}
          readOnly={false}
          clearable
        />
      </MpInputGroup>
      <MpInputGroup
        size="lg"
        variant="outline"
        disabled={disabled}
        readOnly={readonly}
        hint={false}
      >
        <MpInputGroupLabel>Password</MpInputGroupLabel>
        <MpInputPassword
          value={password}
          onValueChange={(next) => setPassword(next ?? "")}
          placeholder="Password toggle inherits disabled"
          clearable
        />
      </MpInputGroup>
    </MpSpace>
  );
}
