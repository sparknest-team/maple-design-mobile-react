import { useId, useState } from "react";
import { createPortal } from "react-dom";

export default function PortalTriggerHelp() {
  const helpId = useId();
  const [helpPanel, setHelpPanel] = useState<HTMLElement | null>(null);
  const [requests, setRequests] = useState(0);

  return (
    <MpSpace direction="column" size={12}>
      <MpUpload aria-label="发票上传" aria-describedby={helpId} accept=".pdf" autoUpload={false}
        requestChoose={chooseFile => {
          setRequests(count => count + 1);
          return chooseFile();
        }}
        renderTrigger={({ chooseFile, disabled }) => <>
          <span>选择发票</span>
          {helpPanel && createPortal(<>
            <p id={helpId}>发票附件须为 PDF 文件。</p>
            <MpButton size="sm" variant="outline" disabled={disabled} onClick={chooseFile}>从帮助区选择附件</MpButton>
          </>, helpPanel)}
        </>} />
      <aside ref={setHelpPanel} />
      <p style={{ margin: 0 }}><output aria-label="触发区请求次数">触发区请求次数：{requests}</output></p>
    </MpSpace>
  );
}
