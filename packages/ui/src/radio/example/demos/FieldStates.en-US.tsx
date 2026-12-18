export default function FieldStates() {
  return <div style={{ display: "grid", gap: 12 }}>
    <MpRadio aria-label="Disabled" value="a" defaultValue="a" disabled>Disabled</MpRadio>
    <MpRadio aria-label="Read only" value="b" defaultValue="b" readOnly>Read only</MpRadio>
    <MpRadio aria-label="Error state" value="c" status="danger">Error state</MpRadio>
  </div>;
}
