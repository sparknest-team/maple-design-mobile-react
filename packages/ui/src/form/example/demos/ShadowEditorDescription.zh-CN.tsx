import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

type Editor = "slider" | "note" | "code" | "upload" | "rating" | "alerts";
type Preset = "slider-help" | "slider-error" | "note" | "code" | "upload" | "rating" | "alerts";

const presetOptions: { label: string; value: Preset }[] = [
  { label: "滑块（提示）", value: "slider-help" },
  { label: "滑块（错误）", value: "slider-error" },
  { label: "配送备注", value: "note" },
  { label: "取件验证码", value: "code" },
  { label: "凭证上传", value: "upload" },
  { label: "配送评分", value: "rating" },
  { label: "配送通知", value: "alerts" },
];

export default function ShadowEditorDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [preset, setPreset] = useState<Preset>("slider-help");
  const [editor, setEditor] = useState<Editor>();
  const [error, setError] = useState(false);
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  function openPreset(target: Preset) {
    if (target === "slider-help" || target === "slider-error") {
      setError(target === "slider-error");
      setEditor("slider");
      return;
    }
    setEditor(target);
  }

  function changeOpen(target: Editor, next: boolean) {
    setEditor(current => next ? target : current === target ? undefined : current);
  }

  return (
    <section>
      <MpSpace wrap align="center">
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="目标编辑器"
          value={preset}
          options={presetOptions}
          onValueChange={next => {
            if (typeof next !== "string") return;
            const selected = next as Preset;
            setPreset(selected);
            setEditor(undefined);
            if (selected === "slider-help" || selected === "slider-error") {
              setError(selected === "slider-error");
            }
          }}
        />
        <MpButton size="sm" onClick={() => openPreset(preset)}>打开所选编辑器</MpButton>
      </MpSpace>
      <div ref={attachShadow} />
      {shadow && createPortal(
        <MpForm layout="vertical">
          <MpForm.Item
            label="预算范围"
            validateStatus={error ? "danger" : undefined}
            help={error ? "最高预算超过审批额度。" : "请选择本季度的预算范围。"}
          >
            <MpSlider
              range
              showInput
              showTooltip={false}
              ariaLabel={["最低预算", "最高预算"]}
              defaultValue={[20, 60]}
              editMode="popup"
              open={editor === "slider"}
              onOpenChange={next => changeOpen("slider", next)}
              popupContainer={shadow.ownerDocument.body}
            />
          </MpForm.Item>
          <MpForm.Item label="配送备注" validateStatus="danger" help="请在配送备注中填写取件联系人。">
            <MpInput aria-label="配送备注" defaultValue="上午十点后到四号装卸口" editMode="popup"
              open={editor === "note"} onOpenChange={next => changeOpen("note", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="取件验证码" validateStatus="danger" help="验证码已过期，请重新获取。">
            <MpVerificationCode aria-label="取件验证码" length={4} editMode="popup"
              open={editor === "code"} onOpenChange={next => changeOpen("code", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="凭证上传" validateStatus="danger" help="请附上凭证后再提交。">
            <MpUpload aria-label="凭证上传" autoUpload={false} editMode="popup"
              open={editor === "upload"} onOpenChange={next => changeOpen("upload", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="配送评分" validateStatus="danger" help="提交前请核对配送评分。">
            <MpRate aria-label="配送评分" defaultValue={2} editMode="popup"
              open={editor === "rating"} onOpenChange={next => changeOpen("rating", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="配送通知" validateStatus="danger" help="启用配送通知前请填写接收地址。">
            <MpSwitch aria-label="配送通知" defaultValue={false} editMode="popup"
              open={editor === "alerts"} onOpenChange={next => changeOpen("alerts", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
        </MpForm>,
        shadow,
      )}
    </section>
  );
}
