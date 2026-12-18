import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

type Editor = "slider" | "note" | "code" | "upload" | "rating" | "alerts";

export default function ShadowEditorDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [editor, setEditor] = useState<Editor>();
  const [error, setError] = useState(false);
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  function openSlider(showError: boolean) {
    setError(showError);
    setEditor("slider");
  }

  function changeOpen(target: Editor, next: boolean) {
    setEditor(current => next ? target : current === target ? undefined : current);
  }

  return (
    <section>
      <button type="button" onClick={() => openSlider(false)}>带提示打开滑块</button>
      <button type="button" onClick={() => openSlider(true)}>带错误打开滑块</button>
      <button type="button" onClick={() => setEditor("note")}>带错误打开配送备注</button>
      <button type="button" onClick={() => setEditor("code")}>带错误打开取件验证码</button>
      <button type="button" onClick={() => setEditor("upload")}>带错误打开凭证上传</button>
      <button type="button" onClick={() => setEditor("rating")}>带错误打开配送评分</button>
      <button type="button" onClick={() => setEditor("alerts")}>带错误打开配送通知</button>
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
