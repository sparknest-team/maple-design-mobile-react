import { useState } from "react";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

const messages = { "en-US": enUS, "zh-CN": zhCN };

export default function LocaleSwitchDemo() {
  const [english, setEnglish] = useState(true);

  return (
    <MpSpace direction="column" align="flex-start" size="sm" block>
      <MpButton aria-pressed={english} onClick={() => setEnglish(value => !value)}>
        Use English for the alert
      </MpButton>
      <MpLocaleProvider locale={english ? "en-US" : "zh-CN"} messages={messages}>
        <MpAlert closable status="success">Delivery preferences saved.</MpAlert>
      </MpLocaleProvider>
    </MpSpace>
  );
}
