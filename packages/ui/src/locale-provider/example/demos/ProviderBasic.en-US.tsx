import { useState } from "react";

const defaultMessages = {
  "zh-CN": { emptyDescription: "No data" },
  "en-US": { emptyDescription: "No data" },
};

const customMessages = {
  "zh-CN": { emptyDescription: "Custom empty state" },
  "en-US": { emptyDescription: "Custom no data" },
};

export default function ProviderBasic() {
  const [custom, setCustom] = useState(false);
  const activeMessages = custom ? customMessages : defaultMessages;

  return (
    <MpSpace direction="column" size={16}>
      <MpCheckbox checked={custom} onValueChange={checked => setCustom(Boolean(checked))}>
        Custom messages
      </MpCheckbox>
      <MpLocaleProvider locale="zh-CN" messages={activeMessages}>
        <MpEmpty />
      </MpLocaleProvider>
      <MpLocaleProvider locale="en-US" messages={activeMessages}>
        <MpEmpty />
      </MpLocaleProvider>
    </MpSpace>
  );
}
