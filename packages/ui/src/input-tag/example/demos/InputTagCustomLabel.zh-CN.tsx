const selected = [{ value: "alice", label: "Alice", department: "设计" }];
const formatLabel = (item: { label?: string; department?: unknown }) =>
  `${String(item.label ?? "")} · ${String(item.department ?? "")}`;

export default function InputTagCustomLabel() {
  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>格式化文字</p>
      <MpInputTag
        aria-label="格式化文字"
        defaultValue={["alice"]}
        options={selected}
        formatLabel={formatLabel}
      />
      <p style={{ margin: 0 }}>自定义内容</p>
      <MpInputTag
        aria-label="自定义内容"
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
