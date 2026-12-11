import { zhCN } from "@maple-design/ui-react/locale";

export default function CardSizeAndHeadings() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 12 }}>
        <MpCard headingLevel={3} size="sm" title="紧凑摘要">适合密集列表。</MpCard>
        <MpCard headingLevel={4} size="md" title="摘要详情">这里是摘要的下一级标题。</MpCard>
        <MpCard headingLevel={5} size="lg" title="补充说明">更宽松的留白。</MpCard>
      </div>
    </MpLocaleProvider>
  );
}
