import { enUS } from "@maple-design/ui-react/locale";

const items = [
  { value: 1, label: "Ambient", department: "Storage" },
  { value: 2, label: "Chilled", department: "Cold Chain" },
];

export default function InputTagCustomLabel() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <p style={{ margin: 0 }}>Format selected text</p>
        <MpInputTag
          aria-label="Formatted tags"
          options={items}
          defaultValue={[2]}
          formatLabel={data => `${String(data.label ?? data.value)} · ${String(data.department ?? "")}`}
        />
        <p style={{ margin: 0 }}>Customize selected content</p>
        <MpInputTag
          aria-label="Rendered tags"
          options={items}
          defaultValue={[1, 2]}
          renderLabel={data => (
            <>
              <strong>{String(data.label ?? data.value)}</strong> · {String(data.department ?? "")}
            </>
          )}
        />
      </MpSpace>
    </MpLocaleProvider>
  );
}
