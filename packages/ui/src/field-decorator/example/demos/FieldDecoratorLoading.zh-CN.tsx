import { useState } from "react";
import type { FieldDecoratorLoadingMode } from "@maple-design/ui-react/field-decorator";

const services = [{ label: "门店取件", value: "pickup" }];

export default function SharedFieldLoading() {
  const [busy, setBusy] = useState(true);
  const [mode, setMode] = useState<FieldDecoratorLoadingMode>("line");
  const [text, setText] = useState("保留派送草稿");
  const loading = {loading: busy, loadingMode: mode};
  return <div>
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <MpCheckbox checked={busy} onValueChange={next => setBusy(next === true)}>正在加载</MpCheckbox>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="加载样式"
        value={mode}
        options={[
          { label: "进度线", value: "line" },
          { label: "指示器", value: "default" },
        ]}
        onValueChange={next => setMode(next === "default" ? "default" : "line")}
      />
    </div>
    <div style={{ display: "grid", maxWidth: 460, gap: 12, marginBlockStart: 12 }}>
      <MpInput {...loading} hint clearable placeholder="派送草稿"
        value={text} onValueChange={value => setText(value ?? "")}
        loadingIcon={<span aria-hidden="true">↻</span>} />
      <MpTextarea {...loading} hint editMode="direct" rows={2} placeholder="多行备注" />
      <MpSelect {...loading} editMode="direct" options={services} aria-label="取件方式"
        placeholder="取件方式" />
      <MpDate {...loading} editMode="direct" aria-label="配送日期"
        placeholder="配送日期" />
    </div>
  </div>;
}
