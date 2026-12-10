import { enUS } from "@maple-design/ui-react/locale";

export default function CardHoverable() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCard hoverable style={{ width: "100%", maxWidth: 360 }} title="Weekly tasks" subtitle="Awaiting review">
        Review the delivery address and deadline.
      </MpCard>
    </MpLocaleProvider>
  );
}
