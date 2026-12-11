import { enUS } from "@maple-design/ui-react/locale";

export default function CardNestedTabs() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCard title="Project progress" headingLevel={3}>
        <MpTabs defaultValue="summary">
          <MpTabs.TabPane name="summary" title="Summary">
            <MpCard title="Delivery plan" headingLevel={4} variant="tonal">Review on Friday.</MpCard>
          </MpTabs.TabPane>
          <MpTabs.TabPane name="details" title="Details">
            <MpCard title="Risk register" headingLevel={4} variant="tonal">No open items.</MpCard>
          </MpTabs.TabPane>
        </MpTabs>
      </MpCard>
    </MpLocaleProvider>
  );
}
