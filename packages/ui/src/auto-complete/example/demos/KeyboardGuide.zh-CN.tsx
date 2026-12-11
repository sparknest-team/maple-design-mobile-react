import { useState, useId } from "react";
const options = ["Vue", "React", "Angular"];

export default function KeyboardGuide() {
  const [value, setValue] = useState<string | null>("");
  const inputId = useId();
  const helpId = useId();
  return (
    <>
      <label htmlFor={inputId}>前端框架</label>
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        id={inputId}
        aria-describedby={helpId}
        style={{ width: "100%", maxWidth: "320px" }}
      />
      <p id={helpId}>使用方向键浏览建议，Enter 选择，Escape 关闭。</p>
    </>
  );
}
