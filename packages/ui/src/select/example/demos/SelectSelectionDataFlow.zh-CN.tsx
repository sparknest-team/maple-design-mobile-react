import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "hangzhou", label: "杭州" },
  { value: "shanghai", label: "上海" },
  { value: "beijing", label: "北京（禁用）", disabled: true },
];
type Field = { value: SelectProps["value"]; count: number; log: string[] };
function emptyField(): Field {
  return { value: undefined, count: 0, log: [] };
}
function show(value: unknown) {
  return value === undefined ? "undefined" : JSON.stringify(value);
}
export default function SelectSelectionDataFlow() {
  const [autoFirst, setAutoFirst] = useState(true);
  const [generation, setGeneration] = useState(0);
  const [inline, setInline] = useState(emptyField);
  const [panel, setPanel] = useState(emptyField);
  function reset() {
    setGeneration((n) => n + 1);
    setInline(emptyField());
    setPanel(emptyField());
  }
  function record(
    kind: "inline" | "panel",
    event: "open-change" | "change" | "update:modelValue",
    next: SelectProps["value"] | boolean,
  ) {
    const update = kind === "inline" ? setInline : setPanel;
    update((field) => {
      const changed =
        event === "update:modelValue" && typeof next !== "boolean";
      return {
        value: changed ? next : field.value,
        count: field.count + (changed ? 1 : 0),
        log: [event + "(" + show(next) + ")", ...field.log].slice(0, 8),
      };
    });
  }
  return (
    <div style={{ display: "grid", gap: 12, minWidth: 0 }}>
      <MpCheckbox
        checked={autoFirst}
        onValueChange={(next) => {
          setAutoFirst(next === true);
          reset();
        }}
        editMode="direct"
      >
        defaultActiveFirstOption = {String(autoFirst)}
      </MpCheckbox>
      <MpButton onClick={reset}>重置两组表单和日志</MpButton>
      <p style={{ margin: 0 }}>
        {" "}
        两组字段初始都没有值。打开后观察候选行的高亮：高亮不代表选中城市。切换开关会重建两组字段，便于从空值重新比较。{" "}
      </p>
      <section style={{ display: "grid", gap: 8, minWidth: 0 }}>
        <h4 style={{ margin: 0 }}>inline · 选择即提交</h4>
        <MpFormItem layout="vertical" hideLabel>
          <MpSelect
            value={inline.value}
            onValueChange={(next) =>
              record("inline", "update:modelValue", next)
            }
            editMode="direct"
            options={options}
            defaultActiveFirstOption={autoFirst}
            placeholder="请选择城市"
            onChange={(next) => record("inline", "change", next)}
            onOpenChange={(next) => record("inline", "open-change", next)}
            key={generation}
            aria-label="请选择城市"
            footer={
              <p style={{ margin: 0, padding: 8 }}>
                form.city = {show(inline.value)} · update:modelValue ×{" "}
                {inline.count}
              </p>
            }
          />
        </MpFormItem>
        <p style={{ margin: 0 }}>
          上下键移动后按
          Enter，或点击城市，才更新表单。只打开、移动候选或关闭，不更新表单。
        </p>
        <p role="status" style={{ margin: 0 }}>
          {" "}
          form.city ={" "}
          <code style={{ overflowWrap: "anywhere" }}>
            {show(inline.value)}
          </code>{" "}
          · update:modelValue × {inline.count}
        </p>
        {inline.log.length > 0 && (
          <ol aria-live="polite">
            {inline.log.map((entry, index) => (
              <li key={index}>
                <code style={{ overflowWrap: "anywhere" }}>{entry}</code>
              </li>
            ))}
          </ol>
        )}
        {inline.log.length === 0 && <p style={{ margin: 0 }}>尚无组件事件。</p>}
      </section>
      <section style={{ display: "grid", gap: 8, minWidth: 0 }}>
        <h4 style={{ margin: 0 }}>popup · 确认后提交草稿</h4>
        <MpFormItem layout="vertical" hideLabel>
          <MpSelect
            value={panel.value}
            onValueChange={(next) => record("panel", "update:modelValue", next)}
            editMode="popup"
            needConfirm
            options={options}
            defaultActiveFirstOption={autoFirst}
            placeholder="选择城市后确认"
            onChange={(next) => record("panel", "change", next)}
            onOpenChange={(next) => record("panel", "open-change", next)}
            key={generation}
            aria-label="选择城市后确认"
            footer={
              <p style={{ margin: 0, padding: 8 }}>
                {" "}
                已提交表单值：{show(panel.value)} · update:modelValue ×{" "}
                {panel.count}
              </p>
            }
          />
        </MpFormItem>
        <p style={{ margin: 0 }}>
          {" "}
          在编辑面板选择城市后，勾选标记表示草稿；确认才保存，取消或 Escape
          丢弃草稿。只有候选高亮、尚未选择，不算草稿选择。{" "}
        </p>
        <p role="status" style={{ margin: 0 }}>
          {" "}
          form.panelCity ={" "}
          <code style={{ overflowWrap: "anywhere" }}>
            {show(panel.value)}
          </code>{" "}
          · update:modelValue × {panel.count}
        </p>
        {panel.log.length > 0 && (
          <ol aria-live="polite">
            {panel.log.map((entry, index) => (
              <li key={index}>
                <code style={{ overflowWrap: "anywhere" }}>{entry}</code>
              </li>
            ))}
          </ol>
        )}
        {panel.log.length === 0 && <p style={{ margin: 0 }}>尚无组件事件。</p>}
      </section>
      <p style={{ margin: 0 }}>
        日志按最新在前排列。open-change 只表示打开或关闭面板；update:modelValue
        才对应表单值更新。
      </p>
    </div>
  );
}
