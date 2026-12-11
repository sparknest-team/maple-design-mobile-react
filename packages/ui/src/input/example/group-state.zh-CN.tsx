import { useState } from "react";
export default function DemoGroupState() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [domain, setDomain] = useState("example");
  const [first, setFirst] = useState("继承状态");
  const [password, setPassword] = useState("CedarMaple");
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace>
        <MpButton
          variant="outline"
          onClick={() => setDisabled((current) => !current)}
        >
          {disabled ? "启用组合" : "禁用组合"}
        </MpButton>
        <MpButton
          variant="outline"
          onClick={() => setReadonly((current) => !current)}
        >
          {readonly ? "允许编辑" : "组合只读"}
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
          placeholder="输入域名"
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
          placeholder="继承组合状态"
          clearable
        />
        <MpInput
          defaultValue="可独立编辑"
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
        <MpInputGroupLabel>密码</MpInputGroupLabel>
        <MpInputPassword
          value={password}
          onValueChange={(next) => setPassword(next ?? "")}
          placeholder="密码切换继承禁用状态"
          clearable
        />
      </MpInputGroup>
    </MpSpace>
  );
}
