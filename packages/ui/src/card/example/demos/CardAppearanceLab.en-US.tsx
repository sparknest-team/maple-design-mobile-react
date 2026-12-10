import { enUS } from "@maple-design/ui-react/locale";

export default function CardAppearanceLab() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        <MpCard title="Default" variant="default" elevation={2}>Elevation marks the surface.</MpCard>
        <MpCard title="Outline" variant="outline">A border defines the edge.</MpCard>
        <MpCard title="Tonal" variant="tonal">A tinted surface frames the content.</MpCard>
      </div>
    </MpLocaleProvider>
  );
}
