export default function FieldStates() {
  return <div style={{ display: "grid", gap: 12 }}>
    <MpRadio aria-label="禁用" value="a" defaultValue="a" disabled>禁用</MpRadio>
    <MpRadio aria-label="只读" value="b" defaultValue="b" readOnly>只读</MpRadio>
    <MpRadio aria-label="错误状态" value="c" status="danger">错误状态</MpRadio>
  </div>;
}
