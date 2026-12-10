import { useState } from "react";
import { showPicker } from "@maple-design/ui-react/picker";
import "@maple-design/ui-react/picker/style";

const slots = [
  { text: "上午", value: "am" },
  { text: "中午（约满）", value: "noon", disabled: true },
  { text: "下午", value: "pm" },
];

export default function OpenDeliveryPicker() {
  const [result, setResult] = useState("请先选择时段");
  async function choose() {
    const selection = await showPicker({
      columns: slots, title: "配送时段",
      confirmButtonText: "确认时段", cancelButtonText: "取消",
    });
    if (selection.state === "close") {
      setResult("已关闭");
      return;
    }
    const label = selection.state === "confirm" ? "已确认" : "已取消";
    setResult(label + ": " + selection.options[0]?.text);
  }
  return (
    <div>
      <MpButton onClick={() => void choose()}>打开配送选择器</MpButton>
      <output aria-live="polite" style={{ display: "block" }}>{result}</output>
    </div>
  );
}
