import { useState } from "react";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

const messages = { "en-US": enUS, "zh-CN": zhCN };

export default function LocaleSwitchDemo() {
  const [english, setEnglish] = useState(false);

  return (
    <MpSpace direction="column" align="flex-start" size="sm" block>
      <MpButton aria-pressed={english} onClick={() => setEnglish(value => !value)}>
        为提示使用英文
      </MpButton>
      <MpLocaleProvider locale={english ? "en-US" : "zh-CN"} messages={messages}>
        <MpAlert closable status="success">配送偏好已保存。</MpAlert>
      </MpLocaleProvider>
    </MpSpace>
  );
}
