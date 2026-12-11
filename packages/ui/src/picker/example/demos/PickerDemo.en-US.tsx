import { useState } from "react";
import { showPicker, type PickerValue } from "@maple-design/ui-react/picker";

const columns = [[{text:"Morning",value:"am"},{text:"Afternoon",value:"pm"}]];

export default function DeliveryTime() {
  const [values,setValues] = useState<PickerValue[]>(["am"]);
  async function choose() {
    const result = await showPicker({title:"Delivery time", columns, defaultValue:values,
      confirmButtonText:"Apply", cancelButtonText:"Cancel"});
    if (result.state === "confirm") setValues(result.values);
  }
  return <section>
    <MpPicker title="Delivery time" toolbar={false} columns={columns} value={values} onValueChange={setValues} />
    <output>{columns[0].find(option => option.value === values[0])?.text}</output>
    <button type="button" onClick={choose}>Choose in a dialog</button>
  </section>;
}
