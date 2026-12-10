import { useEffect, useRef, useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

const draft: UploadFileItem = {
  uid: "receipt", name: "发票草稿.txt", url: "data:text/plain,draft", status: "success", percent: 100,
};
const final: UploadFileItem = { ...draft, name: "正式发票.txt", url: "data:text/plain,final" };

export default function ReplacePendingRemoval() {
  const [files, setFiles] = useState([draft]);
  const [waiting, setWaiting] = useState<string[]>([]);
  const [removed, setRemoved] = useState<string[]>([]);
  const decisions = useRef(new Map<string, (allow: boolean) => void>());
  useEffect(() => {
    const pending = decisions.current;
    return () => {
      for (const resolve of pending.values()) resolve(false);
      pending.clear();
    };
  }, []);

  function decide(name: string) {
    const resolve = decisions.current.get(name);
    decisions.current.delete(name);
    setWaiting(current => current.filter(item => item !== name));
    resolve?.(true);
  }

  function reset() {
    for (const resolve of decisions.current.values()) resolve(false);
    decisions.current.clear();
    setWaiting([]);
    setFiles([draft]);
    setRemoved([]);
  }

  return (
    <MpSpace direction="column" size={12}>
      <MpUpload editMode="direct" aria-label="待确认删除的附件" value={files} onValueChange={setFiles}
        showUploadButton={false} showPreviewButton={false}
        beforeRemove={file => new Promise<boolean>(resolve => {
          const name = file.name ?? "";
          decisions.current.set(name, resolve);
          setWaiting(current => [...current, name]);
        })}
        onRemove={file => setRemoved(current => [...current, file.name ?? ""])} />
      <MpSpace wrap size={8}>
        <MpButton variant="outline" disabled={files[0] !== draft} onClick={() => setFiles([final])}>替换为正式发票</MpButton>
        {waiting.map(name => (
          <MpButton status="danger" key={name} onClick={() => decide(name)}>确认删除 {name}</MpButton>
        ))}
        <MpButton variant="outline" onClick={reset}>重置示例</MpButton>
      </MpSpace>
      <p style={{ margin: 0 }}><output aria-label="删除结果">已删除：{removed.join(", ") || "无"}</output></p>
    </MpSpace>
  );
}
