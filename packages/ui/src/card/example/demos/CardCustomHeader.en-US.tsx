import { enUS } from "@maple-design/ui-react/locale";

export default function CardCustomHeader() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCard header={<header style={{ paddingBlockEnd: 8 }}><h3 style={{ margin: 0 }}>Club notice</h3>
          <small>Updated this month</small></header>} variant="tonal">
        Open to visitors on Saturday afternoon.
      </MpCard>
    </MpLocaleProvider>
  );
}
