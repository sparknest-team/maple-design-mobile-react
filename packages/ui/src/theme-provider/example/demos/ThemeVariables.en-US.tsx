import { useState } from "react";

export default function ThemeVariables() {
  const [accent, setAccent] = useState(true);

  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={accent} onValueChange={next => setAccent(next === true)}>
        Apply local accent
      </MpCheckbox>
      <MpSpace wrap size={12}>
        <MpButton status="primary">Outside the provider</MpButton>
        <MpThemeProvider styleVars={accent ? { "--mp-button-primary-color": "#8c3e75" } : null}>
          <MpButton status="primary">Scoped button</MpButton>
        </MpThemeProvider>
      </MpSpace>
    </MpSpace>
  );
}
