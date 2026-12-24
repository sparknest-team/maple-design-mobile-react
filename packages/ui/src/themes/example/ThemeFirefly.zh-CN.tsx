import { useMemo, useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

const variants = ["default", "text", "outline", "tonal"] as const;
const roles = [
  { status: "primary", label: "黄色主行动" },
  { status: "secondary", label: "中性次级操作" },
  { status: "tertiary", label: "紫色辅助品牌" },
] as const;
const backgrounds = [
  { label: "深蓝", value: "navy", color: "#17224B", text: "#FFFFFF" },
  { label: "白色", value: "light", color: "#FFFFFF", text: "#17224B" },
  { label: "浅灰", value: "muted", color: "#F5F5F5", text: "#17224B" },
  { label: "深灰", value: "dark", color: "#252525", text: "#FFFFFF" },
] as const;

const panelStyle = {
  marginTop: 16,
  padding: 20,
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: 16,
  background: "var(--mp-sys-color-surface-page)",
  color: "var(--mp-sys-color-content-primary)",
} as const;

export default function ThemeFirefly() {
  const [background, setBackground] = useState<(typeof backgrounds)[number]["value"]>("light");
  const [service, setService] = useState("drive");
  const [agreement, setAgreement] = useState(true);
  const [reminder, setReminder] = useState(true);
  const [level, setLevel] = useState<number>(60);
  const [contact, setContact] = useState("");

  const isDarkSurface = background === "navy" || background === "dark";
  const palette = Themes.firefly[isDarkSurface ? "dark" : "light"];

  const cardVars = useMemo(() => {
    const surface = backgrounds.find(item => item.value === background) ?? backgrounds[1];
    return {
      ...palette,
      "--mp-sys-color-surface-page": surface.color,
      "--mp-sys-color-content-primary": surface.text,
      "--mp-button-state-layer-color": surface.color,
    };
  }, [background, palette]);

  const interactionVars = useMemo(
    () => ({
      ...palette,
      "--mp-link-text-color": palette["--mp-link-primary-color"],
      "--mp-link-text-color-primary": palette["--mp-link-primary-color"],
      "--mp-link-text-color-hover": palette["--mp-link-primary-color"],
      "--mp-link-text-color-active": palette["--mp-link-primary-color"],
    }),
    [palette],
  );

  return (
    <section aria-label="萤火虫品牌角色">
      <p>
        primary 为黄色主行动，secondary 为中性次级，tertiary 为紫色辅助。切换整张卡片背景对照文字与描边按钮；黄色文字适合深色背景。
      </p>
      <MpFormItem layout="vertical" size="sm" label="卡片背景">
        <MpRadioGroup
          value={background}
          aria-label="卡片背景"
          options={backgrounds.map(({ label, value }) => ({ label, value }))}
          variant="enclosed"
          size="sm"
          onValueChange={next => {
            const match = backgrounds.find(item => item.value === next);
            if (match) setBackground(match.value);
          }}
        />
      </MpFormItem>
      <MpThemeProvider styleVars={cardVars} style={panelStyle} data-surface={background}>
        {roles.map((role, index) => (
          <div key={role.status} style={{ marginTop: index > 0 ? 20 : 0 }}>
            <p style={{ margin: "0 0 12px" }}>
              {role.label} / {role.status}
            </p>
            <MpSpace wrap>
              {variants.map(variant => (
                <MpButton
                  key={variant}
                  status={role.status}
                  variant={variant}
                  data-brand-status={role.status}
                  data-brand-variant={variant}
                  elevation={false}
                >
                  {variant}
                </MpButton>
              ))}
            </MpSpace>
          </div>
        ))}
      </MpThemeProvider>
      <MpThemeProvider styleVars={interactionVars} style={panelStyle}>
        <h3 style={{ margin: "0 0 12px" }}>紫色选择与焦点反馈</h3>
        <MpSpace direction="column" block align="stretch" size={16}>
          <MpRadioGroup
            value={service}
            aria-label="体验项目选择"
            editMode="direct"
            onValueChange={next => setService(next === "visit" ? "visit" : "drive")}
          >
            <MpRadio editMode="direct" value="drive">预约试驾</MpRadio>
            <MpRadio editMode="direct" value="visit">到店体验</MpRadio>
          </MpRadioGroup>
          <MpCheckbox checked={agreement} editMode="direct" onValueChange={next => setAgreement(next === true)}>
            接收服务信息
          </MpCheckbox>
          <MpSwitch value={reminder} aria-label="体验提醒" onChange={next => setReminder(next === true)} />
          <MpSlider
            value={level}
            aria-label="偏好程度"
            editMode="direct"
            onValueChange={next => {
              if (typeof next === "number") setLevel(next);
            }}
          />
          <MpInput
            value={contact}
            editMode="direct"
            aria-label="萤火虫焦点示例"
            placeholder="点击输入，查看紫色焦点边框"
            onValueChange={next => setContact(next ?? "")}
          />
          <MpLink status="primary">查看服务详情</MpLink>
        </MpSpace>
      </MpThemeProvider>
    </section>
  );
}
