const rows = [
  ["2025 Q4", "26.25", "+64.2%", "26.5%", "-0.03"],
  ["2026 Q1", "18.12", "-31.0%", "24.6%", "0.82"],
  ["2026 Q2", "16.77", "-7.4%", "25.1%", "-0.12"],
];

const columns = [
  "Quarter",
  "Revenue(hundred million)",
  "Quarter-over-quarter",
  "Gross margin",
  "Net profit(hundred million)",
].map((title, index) => ({
  title,
  dataIndex: String(index),
  minWidth: 104,
}));

const records = rows.map((row) => ({ ...row, key: row[0] }));

export default function CardNestedTabs() {
  return (
    <MpCard
      title="Third-quarter outlook"
      headingLevel={2}
      elevation={false}
      style={{ inlineSize: "100%", minInlineSize: 0 }}
      titleAction={<span style={{ whiteSpace: "nowrap", fontSize: 12 }}>2026-08</span>}
    >
      <MpTabs
        swipeable
        defaultValue="performance"
        itemStyle={{ padding: "16px 0 0" }}
        tabListAriaLabel="Analysis dimension"
      >
        <MpTabPane name="industry" title="Supply chain">
          <MpSection title="Supply chain trends" size="sm" headingLevel={3}>
            <MpSpace direction="column" size="lg" align="stretch">
              <MpSection title="Upstream · Raw materials" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>Track changes in copper, steel and plastic costs.</p>
              </MpSection>
              <MpSection title="Downstream · Retail channels" size="sm" headingLevel={4} variant="plain" showMarker>
                <p style={{ margin: 0 }}>Track inventory, promotions and new product sales.</p>
              </MpSection>
            </MpSpace>
          </MpSection>
        </MpTabPane>
        <MpTabPane name="performance" title="Performance">
          <MpSpace direction="column" size="lg" align="stretch">
            <MpSection title="Quarterly figures from cumulative totals" size="sm" headingLevel={3}>
              <div data-tabs-no-swipe style={{ touchAction: "pan-x pan-y" }}>
                <MpTable columns={columns} data={records} pagination={false} />
              </div>
              <p style={{ margin: 0, marginBlockStart: 8 }}>Sample data · Unit: CNY 100 million</p>
            </MpSection>
            <MpSection title="Business summary" size="sm" headingLevel={3}>
              <p style={{ margin: 0 }}>Quarterly revenue 16.77 hundred million yuan, gross margin 25.1%.</p>
            </MpSection>
          </MpSpace>
        </MpTabPane>
        <MpTabPane name="capital" title="Holdings and flows">
          <MpSection title="Fund flows" size="sm" headingLevel={3}>
            Institutional holdings are not yet available for this period.
          </MpSection>
        </MpTabPane>
        <MpTabPane name="technical" title="Technology">
          <MpSection title="Technical analysis" size="sm" headingLevel={3}>
            No technical analysis data.
          </MpSection>
        </MpTabPane>
      </MpTabs>
    </MpCard>
  );
}
