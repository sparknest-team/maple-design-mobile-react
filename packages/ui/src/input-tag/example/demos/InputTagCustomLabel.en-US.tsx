const selected = [{ value: "alice", label: "Alice", department: "Design" }];
const formatLabel = (item: { label?: string; department?: unknown }) =>
  `${String(item.label ?? "")} · ${String(item.department ?? "")}`;

export default function InputTagCustomLabel() {
  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>Format selected text</p>
      <MpInputTag
        aria-label="Format selected text"
        defaultValue={["alice"]}
        options={selected}
        formatLabel={formatLabel}
      />
      <p style={{ margin: 0 }}>Customize selected content</p>
      <MpInputTag
        aria-label="Customize selected content"
        defaultValue={["alice"]}
        options={selected}
        renderLabel={(data) => (
          <>
            <strong>{String(data.label ?? data.value)}</strong> · {String(data.department ?? "")}
          </>
        )}
      />
    </MpSpace>
  );
}
