import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CardContentSlots() {
  const [pinned, setPinned] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCard title="待评审提案" headingLevel={3} subtitle="下一次评审"
        titleAction={<button type="button" onClick={() => setPinned(value => !value)} aria-pressed={pinned}>置顶</button>}
        description="整理当前的交付依赖。"
        topDivider bottomDivider footerAlign="start"
        footer={<output aria-live="polite">{pinned ? "已置顶" : "未置顶"}</output>}>
        评审涵盖时间安排和负责人。
      </MpCard>
    </MpLocaleProvider>
  );
}
