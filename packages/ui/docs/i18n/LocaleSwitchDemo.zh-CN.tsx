import { useState } from "react";
import { enUS, zhCN } from "@maple-design/ui-react/locale";

const messages = { "en-US": enUS, "zh-CN": zhCN };

export default function LocaleSwitchDemo() {
  const [english, setEnglish] = useState(false);

  return (
    <section>
      <button type="button" aria-pressed={english} onClick={() => setEnglish(value => !value)}>
        为提示使用英文
      </button>
      <MpLocaleProvider locale={english ? "en-US" : "zh-CN"} messages={messages}>
        <MpAlert closable status="success">配送偏好已保存。</MpAlert>
      </MpLocaleProvider>
    </section>
  );
}
