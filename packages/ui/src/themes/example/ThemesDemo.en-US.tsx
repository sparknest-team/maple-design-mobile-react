import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "firefly";

const cities = [
  { label: "Shanghai", value: "shanghai" },
  { label: "Beijing", value: "beijing" },
];

export default function ThemesDemo() {
  const [family, setFamily] = useState<Family>("default");
  const [dark, setDark] = useState(false);
  const [model, setModel] = useState({
    name: "",
    city: "shanghai",
    service: "test-drive",
    note: "",
    notice: true,
  });
  const [result, setResult] = useState("");
  const mode = dark ? "dark" : "light";

  return (
    <MpSpace direction="column" block size={12}>
      <MpSpace wrap align="center" size={12}>
        <MpRadioGroup
          aria-label="Brand theme"
          variant="enclosed"
          size="sm"
          value={family}
          options={[
            { label: "Default", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onValueChange={next => setFamily(next === "firefly" ? "firefly" : "default")}
        />
        <MpCheckbox checked={dark} onValueChange={next => setDark(next === true)}>
          Dark mode
        </MpCheckbox>
      </MpSpace>
      <MpThemeProvider
        theme={Themes[family][mode]}
        tag="section"
        aria-label="Themed form preview"
        style={{
          minWidth: 0,
          padding: 16,
          borderRadius: 12,
          border: "1px solid var(--mp-sys-color-border-default)",
          color: "var(--mp-sys-color-content-primary)",
          background: "var(--mp-sys-color-surface-page)",
        }}
      >
        <h2 style={{ margin: "0 0 8px", fontSize: 18 }}>Book test drive</h2>
        <p style={{ margin: "0 0 16px" }}>Switch themes to compare the buttons, inputs, selectors and text.</p>
        <MpForm
          model={model}
          layout="vertical"
          onModelChange={next => setModel(prev => ({ ...prev, ...next }))}
          onSubmitSuccess={() => setResult("Appointment details validated (local demo)")}
        >
          <MpFormItem field="name" label="Contact" required>
            <MpInput
              value={model.name}
              aria-label="Contact"
              placeholder="Enter a name"
              clearable
              onValueChange={next => setModel(prev => ({ ...prev, name: next ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="city" label="City">
            <MpSelect
              value={model.city}
              options={cities}
              aria-label="City"
              onValueChange={next => setModel(prev => ({ ...prev, city: typeof next === "string" ? next : "shanghai" }))}
            />
          </MpFormItem>
          <MpFormItem field="service" label="Project">
            <MpRadioGroup
              value={model.service}
              onValueChange={next => setModel(prev => ({ ...prev, service: next === "visit" ? "visit" : "test-drive" }))}
            >
              <MpRadio value="test-drive">Test drive</MpRadio>
              <MpRadio value="visit">In-store experience</MpRadio>
            </MpRadioGroup>
          </MpFormItem>
          <MpFormItem field="note" label="Notes">
            <MpTextarea
              value={model.note}
              aria-label="Notes"
              placeholder="Other requirements"
              onValueChange={next => setModel(prev => ({ ...prev, note: next ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="notice" label="Appointment reminder">
            <MpSwitch
              value={model.notice}
              aria-label="Appointment reminder"
              onChange={next => setModel(prev => ({ ...prev, notice: next === true }))}
            />
          </MpFormItem>
          <MpButton status="primary" block htmlType="submit">
            Book appointment
          </MpButton>
          {result && <p role="status">{result}</p>}
        </MpForm>
      </MpThemeProvider>
    </MpSpace>
  );
}
