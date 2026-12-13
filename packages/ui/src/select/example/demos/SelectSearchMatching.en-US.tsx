import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const modes = [
  { value: "label", label: "Default: match only label" },
  { value: "both", label: "Configuration: value or label" },
];
export default function SelectSearchMatching() {
  const [mode, setMode] = useState("label");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("");
  return (
    <MpSpace direction="column" align="stretch">
      <MpFormItem layout="vertical" size="sm" label="Match field">
        <MpRadioGroup
          value={mode}
          onValueChange={(next) => setMode(String(next))}
          aria-label="Match field"
          options={modes}
          variant="enclosed"
          size="sm"
        />
      </MpFormItem>
      <MpSpace>
        <MpSwitch
          value={caseSensitive}
          onValueChange={(next) => setCaseSensitive(next === true)}
          aria-label="Match case"
        />
        <span>Match case</span>
      </MpSpace>
      <MpSelect
        value={value}
        onValueChange={setValue}
        options={options}
        caseSensitive={caseSensitive}
        searchFields={mode === "both" ? ["value", "label"] : ["label"]}
        searchDelay={0}
        filterable
        placeholder="Input Apple, apple or USER_A"
        aria-label="Input Apple, apple or USER_A"
      />
      <p>
        {" "}
        Default search label, Case insensitive. With two fields configured,,
        USER_A and Apple can find the same option.{" "}
      </p>
    </MpSpace>
  );
}
