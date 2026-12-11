import { zhCN } from "@maple-design/ui-react/locale";

export default function CardNestedTabs() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCard title="项目进度" headingLevel={3}>
        <MpTabs defaultValue="summary">
          <MpTabs.TabPane name="summary" title="摘要">
            <MpCard title="交付计划" headingLevel={4} variant="tonal">周五过目。</MpCard>
          </MpTabs.TabPane>
          <MpTabs.TabPane name="details" title="详情">
            <MpCard title="风险记录" headingLevel={4} variant="tonal">暂无未处理事项。</MpCard>
          </MpTabs.TabPane>
        </MpTabs>
      </MpCard>
    </MpLocaleProvider>
  );
}
