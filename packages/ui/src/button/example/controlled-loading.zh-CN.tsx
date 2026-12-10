import { useState } from "react";
const delay = () => new Promise<void>((resolve) => setTimeout(resolve, 800));
export default function ButtonControlledLoading() {
  const [saving, setSaving] = useState(false);
  const [failing, setFailing] = useState(false);
  const [message, setMessage] = useState("点击保存，观察业务控制的 loading");

  async function save() {
    if (saving) return;
    setSaving(true);
    try {
      await delay();
      setMessage("保存完成");
    } finally {
      setSaving(false);
    }
  }
  async function recover() {
    if (failing) return;
    setFailing(true);
    try {
      await delay();
      throw new Error("模拟请求失败");
    } catch (error) {
      if (error instanceof Error) setMessage(error.message);
    } finally {
      setFailing(false);
    }
  }
  return (
    <MpSpace direction="column" size={12}>
      <p>
        click 支持 async 回调；业务通过 loading 展示等待，在 finally 中恢复。
      </p>
      <MpSpace wrap size={12}>
        <MpButton loading={saving} onClick={save}>
          保存
        </MpButton>
        <MpButton loading={failing} onClick={recover}>
          失败与恢复
        </MpButton>
      </MpSpace>
      <p aria-live="polite">{message}</p>
    </MpSpace>
  );
}
