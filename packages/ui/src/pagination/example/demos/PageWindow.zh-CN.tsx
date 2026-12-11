import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function PageWindow() {
  const [buffer, setBuffer] = useState(2);
  const [more, setMore] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", lineHeight: "17px" }}>
          <MpRadio.Group aria-label="缓冲页数" editMode="direct" value={buffer}
            options={[0, 1, 2].map(value => ({ value, label: `缓冲页数 ${value}` }))}
            onValueChange={value => setBuffer(Number(value))} />
          <MpSwitch aria-label="显示更多" editMode="direct" value={more}
            onValueChange={value => setMore(value === true)} /> 显示更多
        </div>
        <MpPagination total={500} defaultValue={12} bufferSize={buffer} showMore={more} responsive={false} />
      </div>
    </MpLocaleProvider>
  );
}
