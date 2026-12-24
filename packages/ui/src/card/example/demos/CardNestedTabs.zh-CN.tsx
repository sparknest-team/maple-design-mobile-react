const rows = [
  ["2025 Q4", "26.25", "+64.2%", "26.5%", "-0.03"],
  ["2026 Q1", "18.12", "-31.0%", "24.6%", "0.82"],
  ["2026 Q2", "16.77", "-7.4%", "25.1%", "-0.12"],
];

const columns = ["单季", "营收(亿)", "环比", "毛利率", "净利(亿)"].map((title, index) => ({
  title,
  dataIndex: String(index),
  minWidth: 104,
}));

const records = rows.map((row) => ({ ...row, key: row[0] }));

export default function CardNestedTabs() {
  return (
    <MpCard
      title="三季报前瞻"
      headingLevel={2}
      elevation={false}
      style={{ inlineSize: "100%", minInlineSize: 0 }}
      titleAction={<span style={{ whiteSpace: "nowrap", fontSize: 12 }}>2026-08</span>}
    >
      <MpTabs
        swipeable
        defaultValue="performance"
        itemStyle={{ padding: "16px 0 0" }}
        tabListAriaLabel="分析维度"
      >
        <MpTabPane name="industry" title="产业链">
          <MpSection title="产业链观察" size="sm" headingLevel={3}>
            <MpSpace direction="column" size="lg" align="stretch">
              <MpSection title="上游 · 原材料" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>关注铜、钢材与塑料采购成本变化。</p>
              </MpSection>
              <MpSection title="下游 · 终端渠道" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>关注渠道库存、促销节奏与新品销售表现。</p>
              </MpSection>
            </MpSpace>
          </MpSection>
        </MpTabPane>
        <MpTabPane name="performance" title="业绩">
          <MpSpace direction="column" size="lg" align="stretch">
            <MpSection title="单季还原（累计相减）" size="sm" headingLevel={3}>
              <div data-tabs-no-swipe style={{ touchAction: "pan-x pan-y" }}>
                <MpTable columns={columns} data={records} pagination={false} />
              </div>
              <p style={{ margin: 0, marginBlockStart: 8 }}>示例数据 · 单位：亿元</p>
            </MpSection>
            <MpSection title="经营摘要" size="sm" headingLevel={3}>
              <p style={{ margin: 0 }}>本季营收 16.77 亿元，毛利率 25.1%。</p>
            </MpSection>
          </MpSpace>
        </MpTabPane>
        <MpTabPane name="capital" title="筹码·资金">
          <MpSection title="资金观察" size="sm" headingLevel={3}>
            本期机构持仓数据尚未披露。
          </MpSection>
        </MpTabPane>
        <MpTabPane name="technical" title="技术">
          <MpSection title="技术观察" size="sm" headingLevel={3}>
            暂无技术分析数据。
          </MpSection>
        </MpTabPane>
      </MpTabs>
    </MpCard>
  );
}
