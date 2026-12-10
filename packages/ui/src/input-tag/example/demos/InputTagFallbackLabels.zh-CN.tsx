import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";
import { zhCN } from "@maple-design/ui-react/locale";

export default function InputTagFallbackLabels() {
  const [urls, setUrls] = useState<InputTagValue>(["https://react.dev", "https://github.com"]);
  const [titles, setTitles] = useState<Record<string, string>>({});

  function loadTitles() {
    setTitles({ "https://react.dev": "React", "https://github.com": "GitHub" });
  }

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <MpInputTag
          aria-label="原始值反显"
          value={urls}
          onValueChange={setUrls}
          fallbackOption={value => ({ value, label: titles[String(value)] ?? String(value) })}
          clearable
        />
        <div>
          <MpButton onClick={loadTitles}>模拟获取标题</MpButton>
        </div>
        <pre style={{ margin: 0 }}>{JSON.stringify(urls, null, 2)}</pre>
      </MpSpace>
    </MpLocaleProvider>
  );
}
