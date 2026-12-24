import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "firefly";

const cities = [
  { label: "上海", value: "shanghai" },
  { label: "北京", value: "beijing" },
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
          aria-label="品牌主题"
          variant="enclosed"
          size="sm"
          value={family}
          options={[
            { label: "默认", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onValueChange={next => setFamily(next === "firefly" ? "firefly" : "default")}
        />
        <MpCheckbox checked={dark} onValueChange={next => setDark(next === true)}>
          深色模式
        </MpCheckbox>
      </MpSpace>
      <MpThemeProvider
        theme={Themes[family][mode]}
        tag="section"
        aria-label="主题表单预览"
        style={{
          minWidth: 0,
          padding: 16,
          borderRadius: 12,
          border: "1px solid var(--mp-sys-color-border-default)",
          color: "var(--mp-sys-color-content-primary)",
          background: "var(--mp-sys-color-surface-page)",
        }}
      >
        <h2 style={{ margin: "0 0 8px", fontSize: 18 }}>预约试驾</h2>
        <p style={{ margin: "0 0 16px" }}>切换主题，比较按钮、输入框、选择控件和文字的外观。</p>
        <MpForm
          model={model}
          layout="vertical"
          onModelChange={next => setModel(prev => ({ ...prev, ...next }))}
          onSubmitSuccess={() => setResult("预约信息校验通过（本地演示）")}
        >
          <MpFormItem field="name" label="联系人" required>
            <MpInput
              value={model.name}
              aria-label="联系人"
              placeholder="请输入姓名"
              clearable
              onValueChange={next => setModel(prev => ({ ...prev, name: next ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="city" label="体验城市">
            <MpSelect
              value={model.city}
              options={cities}
              aria-label="体验城市"
              onValueChange={next => setModel(prev => ({ ...prev, city: typeof next === "string" ? next : "shanghai" }))}
            />
          </MpFormItem>
          <MpFormItem field="service" label="体验项目">
            <MpRadioGroup
              value={model.service}
              onValueChange={next => setModel(prev => ({ ...prev, service: next === "visit" ? "visit" : "test-drive" }))}
            >
              <MpRadio value="test-drive">试驾</MpRadio>
              <MpRadio value="visit">到店体验</MpRadio>
            </MpRadioGroup>
          </MpFormItem>
          <MpFormItem field="note" label="备注">
            <MpTextarea
              value={model.note}
              aria-label="备注"
              placeholder="其他体验需求"
              onValueChange={next => setModel(prev => ({ ...prev, note: next ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="notice" label="预约提醒">
            <MpSwitch
              value={model.notice}
              aria-label="预约提醒"
              onChange={next => setModel(prev => ({ ...prev, notice: next === true }))}
            />
          </MpFormItem>
          <MpButton status="primary" block htmlType="submit">
            提交预约
          </MpButton>
          {result && <p role="status">{result}</p>}
        </MpForm>
      </MpThemeProvider>
    </MpSpace>
  );
}
