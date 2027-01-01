import { useState } from "react";
import enUS from "@maple-design/ui-react/locale/en-US";
import faIR from "@maple-design/ui-react/locale/fa-IR";
import jaJP from "@maple-design/ui-react/locale/ja-JP";
import zhCN from "@maple-design/ui-react/locale/zh-CN";
import zhTW from "@maple-design/ui-react/locale/zh-TW";

const messages = {
  "en-US": enUS,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  "ja-JP": jaJP,
  "fa-IR": faIR,
};

const options = [
  { code: "en-US", label: "English (en-US)" },
  { code: "zh-CN", label: "Simplified Chinese (zh-CN)" },
  { code: "zh-TW", label: "Traditional Chinese (zh-TW)" },
  { code: "ja-JP", label: "Japanese (ja-JP)" },
  { code: "fa-IR", label: "Persian (fa-IR · RTL)" },
] as const;

export default function LocaleSwitchDemo() {
  const [activeCode, setActiveCode] = useState<(typeof options)[number]["code"]>("en-US");
  const activeDir = activeCode === "fa-IR" ? "rtl" : "ltr";

  return (
    <MpSpace direction="column" size="sm" block>
      <MpSpace wrap size="xs">
        {options.map((item) => (
          <MpButton
            key={item.code}
            size="sm"
            status={activeCode === item.code ? "primary" : "default"}
            variant={activeCode === item.code ? "default" : "outline"}
            aria-pressed={activeCode === item.code}
            onClick={() => setActiveCode(item.code)}
          >
            {item.label}
          </MpButton>
        ))}
      </MpSpace>

      <MpLocaleProvider locale={activeCode} messages={messages} dir={activeDir}>
        <MpSpace direction="column" size="sm" block>
          <MpAlert closable status="info">
            Active subtree locale: {activeCode} (direction: {activeDir.toUpperCase()}), isolated to this container.
          </MpAlert>
          <MpPagination total={86} showTotal simple />
          <MpEmpty />
        </MpSpace>
      </MpLocaleProvider>
    </MpSpace>
  );
}
