import { useState } from "react";

export default function FormReadingPlaceholders() {
  const [reading, setReading] = useState(true);
  const [emptyText, setEmptyText] = useState("-");
  const [model, setModel] = useState<{
    name: string | null;
    code: string | null;
    nickname: string | null;
    quantity: number | null | undefined;
  }>({
    name: null,
    code: null,
    nickname: null,
    quantity: 0,
  });

  return (
    <MpSpace direction="column" align="stretch">
      <p style={{ margin: 0 }}>初始阅读模式：姓名显示“-”，编号和昵称使用各自覆盖；数量 0 仍显示 0。</p>
      <MpSpace wrap align="center">
        <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
          阅读模式
        </MpCheckbox>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="空值占位文案"
          value={emptyText}
          options={[
            { label: '默认 "-"', value: "-" },
            { label: '使用“暂无”', value: "暂无" },
          ]}
          onValueChange={next => {
            if (typeof next === "string") setEmptyText(next);
          }}
        />
      </MpSpace>
      <MpForm model={model} layout="vertical" readPretty={reading} emptyText={emptyText}>
        <MpFormItem field="name" label="姓名：继承 Form">
          <MpInput
            value={model.name}
            onValueChange={(v) => setModel((prev) => ({ ...prev, name: v }))}
          />
        </MpFormItem>
        <MpFormItem field="code" label="编号：覆盖 FormItem" emptyText="未分配">
          <MpInput
            value={model.code}
            onValueChange={(v) => setModel((prev) => ({ ...prev, code: v }))}
          />
        </MpFormItem>
        <MpFormItem field="nickname" label="昵称：覆盖字段" emptyText="未分配">
          <MpInput
            value={model.nickname}
            emptyText="匿名"
            onValueChange={(v) => setModel((prev) => ({ ...prev, nickname: v }))}
          />
        </MpFormItem>
        <MpFormItem field="quantity" label="数量">
          <MpInputNumber
            value={model.quantity}
            onValueChange={(v) => setModel((prev) => ({ ...prev, quantity: v }))}
          />
        </MpFormItem>
      </MpForm>
      <p style={{ margin: 0 }}>
        当前模型: <output>{JSON.stringify(model)}</output>
      </p>
    </MpSpace>
  );
}
