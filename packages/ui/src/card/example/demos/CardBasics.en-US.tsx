import { enUS } from "@maple-design/ui-react/locale";

export default function CardBasics() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCard title="Delivery information" subtitle="Arrives on Friday" headingLevel={3}>
        Reception will notify you when the parcel arrives.
      </MpCard>
    </MpLocaleProvider>
  );
}
