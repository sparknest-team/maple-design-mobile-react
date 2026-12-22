import { useId, useState } from "react";

export default function ResetEditors() {
  const id = useId();
  const [model, setModel] = useState({ route: "North", depot: "Port depot" });
  const [submitted, setSubmitted] = useState("");

  return <div>
    <MpForm id={id} layout="vertical" model={model} onModelChange={next => {
      setModel({ route: String(next.route ?? ""), depot: String(next.depot ?? "") });
    }} onSubmitSuccess={values => { setSubmitted(String(values.depot ?? "")); }}
      onSubmitFailed={({ errors }) => setSubmitted(Object.values(errors)[0]?.message ?? "")}
      onReset={() => setSubmitted("")}>
      <MpForm.Item field="route" label="Delivery route" required>
        <MpInput value={model.route} onValueChange={route => setModel(previous => ({...previous, route: route ?? ""}))} />
      </MpForm.Item>
      <MpForm.Item field="depot" label="Delivery depot" required>
        <MpInput editMode="popup" value={model.depot} onValueChange={depot => setModel(previous => ({...previous, depot: depot ?? ""}))} />
      </MpForm.Item>
    </MpForm>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <MpButton htmlType="submit" form={id}>Submit form</MpButton>
      <MpButton htmlType="reset" form={id}>Reset form</MpButton>
    </div>
    <output aria-label="Current model">{JSON.stringify(model)}</output>
    <p role="status">{submitted}</p>
  </div>;
}
