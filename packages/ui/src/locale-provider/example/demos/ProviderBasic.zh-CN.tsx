import { useState } from "react";

const defaultMessages = {
  "zh-CN": { emptyDescription: "暂无数据" },
  "en-US": { emptyDescription: "No data" },
};

const customMessages = {
  "zh-CN": { emptyDescription: "自定义暂无数据" },
  "en-US": { emptyDescription: "Custom no data" },
};

export default function ProviderBasic() {
  const [custom, setCustom] = useState(false);
  const activeMessages = custom ? customMessages : defaultMessages;

  return (
    <MpSpace direction="column" size={16}>
      <MpCheckbox checked={custom} onValueChange={checked => setCustom(Boolean(checked))}>
        自定义语言包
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
