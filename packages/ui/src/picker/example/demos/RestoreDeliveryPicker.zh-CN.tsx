import { Activity, useState } from "react";

const options = [
  { value: "standard", text: "标准配送" },
  { value: "express", text: "加急配送" },
];

export default function RestoreDeliveryPicker() {
  const [value, setValue] = useState(["standard"]);
  const [visible, setVisible] = useState(true);
  const [requests, setRequests] = useState(0);

  return (
    <section>
      <button type="button" onClick={() => setVisible(current => !current)}>
        {visible ? "隐藏配送选择器" : "显示配送选择器"}
      </button>
      <p>已保存服务 <output>{options.find(option => option.value === value[0])?.text}</output></p>
      <p>选值请求 <output>{requests}</output></p>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpPicker columns={options} value={value} title="配送服务" columnLabels={["配送选项"]}
          onValueChange={() => setRequests(count => count + 1)}
          onConfirm={values => setValue(values.map(String))}
          confirmButtonText="保存配送服务" />
      </Activity>
    </section>
  );
}
