import regions from "@maple-design/ui-react/json/area.json";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import type { PickerValue } from "@maple-design/ui-react/picker";

export default function AreaPicker() {
  function handleChange(values: PickerValue[], indexes: number[]) {
    Message(`选中值：${values.toString()}，索引：${indexes.toString()}`);
  }

  return <MpPicker columns={regions} cascade onChange={handleChange} />;
}
