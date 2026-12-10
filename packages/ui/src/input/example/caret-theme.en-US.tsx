import { useId, useState, type CSSProperties } from "react";

export default function CaretTheme() {
  const id = useId();
  const [color, setColor] = useState("#16785e");
  const caretStyle = { "--mp-input-caret-color": color } as CSSProperties;

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <label>
        {"Custom color"}{" "}
        <select value={color} onChange={event => setColor(event.currentTarget.value)}>
          <option value="#16785e">{"Green"}</option>
          <option value="#b93a4b">{"Red"}</option>
        </select>
      </label>
      <div>
        <label htmlFor={id + "-default"}>{"Default caret"}</label>
        <MpInput id={id + "-default"} defaultValue={"Inventory code"} />
      </div>
      <div>
        <label htmlFor={id + "-custom"}>{"Custom caret"}</label>
        <MpInput id={id + "-custom"} defaultValue="A-102" style={caretStyle} />
      </div>
    </div>
  );
}
