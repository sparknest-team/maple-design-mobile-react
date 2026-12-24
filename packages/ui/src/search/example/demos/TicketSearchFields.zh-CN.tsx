import { useState } from "react";
import type { SearchResult } from "@maple-design/ui-react/search";

const fields = [
  { value: "name", label: "设备名称", placeholder: "输入名称" },
  { value: "id", label: "设备 ID", placeholder: "输入 ID" },
];

export default function TicketSearchFields() {
  const [field, setField] = useState("name");
  const [model, setModel] = useState<Record<string, unknown>>({
    name: "设备 A",
    tenant: "demo",
  });
  const [accepted, setAccepted] = useState(true);
  const [history, setHistory] = useState(["设备 A", "42"]);
  const [result, setResult] = useState<SearchResult>();

  function updateModel(proposal: Record<string, unknown>) {
    if (accepted) setModel(proposal);
  }
  function updateField(proposal: string) {
    if (accepted) setField(proposal);
  }
  function search(next: SearchResult) {
    setResult(next);
    setHistory(next.recentSearches);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: "100%",
      }}
    >
      <MpCheckbox
        checked={accepted}
        onValueChange={(next) => setAccepted(next === true)}
      >
        接受输入与清空（关闭后父级拒绝更新）
      </MpCheckbox>
      <MpSearch
        aria-label="设备查询"
        model={model}
        field={field}
        fields={fields}
        recentSearches={history}
        editMode="direct"
        searchButton
        buttonText="搜索"
        clearable
        onModelChange={updateModel}
        onFieldChange={updateField}
        onSearch={search}
      />
      <MpButton
        variant="text"
        onClick={() => setModel({ name: "外部替换", tenant: "demo" })}
      >
        外部替换模型
      </MpButton>
      <div>已接受模型：{JSON.stringify(model)}</div>
      {!accepted && (
        <p role="status">父级正在拒绝输入和清空；打开上方开关后恢复。</p>
      )}
      {result && (
        <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
