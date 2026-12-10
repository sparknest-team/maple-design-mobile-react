import { zhCN } from "@maple-design/ui-react/locale";

const items = [
  { value: 1, label: "常温", department: "仓储" },
  { value: 2, label: "冷藏", department: "冷链" },
];

export default function InputTagCustomLabel() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <p style={{ margin: 0 }}>格式化文字</p>
        <MpInputTag
          aria-label="格式化标签"
          options={items}
          defaultValue={[2]}
          formatLabel={data => `${String(data.label ?? data.value)} · ${String(data.department ?? "")}`}
        />
        <p style={{ margin: 0 }}>自定义内容</p>
        <MpInputTag
          aria-label="自定义内容标签"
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
