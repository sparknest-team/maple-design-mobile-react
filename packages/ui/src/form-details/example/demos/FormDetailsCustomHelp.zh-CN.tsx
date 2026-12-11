import { useId, useState } from "react";

export default function FormDetailsCustomHelp() {
  const [showHelper, setShowHelper] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const tipId = useId();
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={showHelper} onValueChange={checked => setShowHelper(Boolean(checked))}>
        显示配送提示
      </MpCheckbox>
      <MpFormDetails errorMessage="请输入订单编号。">
        {showHelper && (
          <div style={{ display: "grid", gap: 6 }}>
            <MpButton
              size="sm"
              variant="outline"
              aria-expanded={expanded}
              aria-controls={tipId}
              onClick={() => setExpanded(value => !value)}
            >
              配送说明
            </MpButton>
            <p id={tipId} hidden={!expanded} style={{ margin: 0 }}>
              如果入口有限制，请填写门禁码。
            </p>
          </div>
        )}
      </MpFormDetails>
    </MpSpace>
  );
}
