import { Activity, useState } from "react";

const options = [
  { value: "standard", text: "Standard" },
  { value: "express", text: "Express" },
];

export default function RestoreDeliveryPicker() {
  const [value, setValue] = useState(["standard"]);
  const [visible, setVisible] = useState(true);
  const [requests, setRequests] = useState(0);

  return (
    <section>
      <button type="button" onClick={() => setVisible(current => !current)}>
        {visible ? "Hide delivery picker" : "Show delivery picker"}
      </button>
      <p>Saved service <output>{options.find(option => option.value === value[0])?.text}</output></p>
      <p>Selection requests <output>{requests}</output></p>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpPicker columns={options} value={value} title="Delivery service" columnLabels={["Delivery option"]}
          onValueChange={() => setRequests(count => count + 1)}
          onConfirm={values => setValue(values.map(String))}
          confirmButtonText="Save service" />
      </Activity>
    </section>
  );
}
