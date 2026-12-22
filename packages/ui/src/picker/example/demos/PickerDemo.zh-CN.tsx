import { useState } from "react";
import { showPicker, type PickerValue } from "@maple-design/ui-react/picker";

const columns = [[{text:"上午",value:"am"},{text:"下午",value:"pm"}]];

export default function DeliveryTime() {
  const [values,setValues] = useState<PickerValue[]>(["am"]);
  async function choose() {
    const result = await showPicker({title:"配送时段", columns, defaultValue:values,
      confirmButtonText:"确认", cancelButtonText:"取消"});
    if (result.state === "confirm") setValues(result.values);
  }
  return <section>
    <MpPicker title="配送时段" toolbar={false} columns={columns} value={values} onValueChange={setValues} />
    <output>{columns[0].find(option => option.value === values[0])?.text}</output>
    <MpButton size="sm" onClick={choose}>在弹层中选择</MpButton>
  </section>;
}
