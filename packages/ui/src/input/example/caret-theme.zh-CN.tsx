import { useId, useState, type CSSProperties } from "react";

export default function CaretTheme() {
  const id = useId();
  const [color, setColor] = useState("#16785e");
  const caretStyle = { "--mp-input-caret-color": color } as CSSProperties;

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <label>
        {"自定义颜色"}{" "}
        <select value={color} onChange={event => setColor(event.currentTarget.value)}>
          <option value="#16785e">{"绿色"}</option>
          <option value="#b93a4b">{"红色"}</option>
        </select>
      </label>
      <div>
        <label htmlFor={id + "-default"}>{"默认光标"}</label>
        <MpInput id={id + "-default"} defaultValue={"库存编码"} />
      </div>
      <div>
        <label htmlFor={id + "-custom"}>{"自定义光标"}</label>
        <MpInput id={id + "-custom"} defaultValue="A-102" style={caretStyle} />
      </div>
    </div>
  );
}
