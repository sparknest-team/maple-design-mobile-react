import { useState } from "react";

export default function ThemeVariables() {
  const [accent, setAccent] = useState(true);

  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={accent} onValueChange={next => setAccent(next === true)}>
        应用局部强调色
      </MpCheckbox>
      <MpSpace wrap size={12}>
        <MpButton status="primary">外部按钮</MpButton>
        <MpThemeProvider styleVars={accent ? { "--mp-button-primary-color": "#8c3e75" } : null}>
          <MpButton status="primary">局部按钮</MpButton>
        </MpThemeProvider>
      </MpSpace>
    </MpSpace>
  );
}
