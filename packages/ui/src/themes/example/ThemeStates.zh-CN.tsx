import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

export default function ThemeStates() {
  const [dark, setDark] = useState(false);

  return (
    <div>
      <label>
        <input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />
        深色控件
      </label>
      <MpThemeProvider theme={Themes.firefly[dark ? "dark" : "light"]}
        tag="section" aria-label="萤火虫控件状态"
        style={{padding: 12, background: "var(--mp-sys-color-surface-page)", color: "var(--mp-sys-color-content-primary)"}}>
        <p><MpInput aria-label="联系人" placeholder="输入姓名" /></p>
        <p><MpInput aria-label="不可编辑的联系人" defaultValue="不可编辑" disabled /></p>
        <p><MpCheckbox defaultChecked>接收更新</MpCheckbox></p>
        <p><MpSwitch aria-label="提醒" defaultValue={true} /></p>
        <MpButton loading status="primary">正在保存</MpButton>{" "}
        <MpButton disabled>不可用操作</MpButton>
      </MpThemeProvider>
    </div>
  );
}
