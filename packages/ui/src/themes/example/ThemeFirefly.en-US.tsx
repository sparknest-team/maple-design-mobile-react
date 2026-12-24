import { useMemo, useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

const variants = ["default", "text", "outline", "tonal"] as const;
const roles = [
  { status: "primary", label: "Yellow primary action" },
  { status: "secondary", label: "Neutral secondary action" },
  { status: "tertiary", label: "Violet auxiliary brand" },
] as const;
const backgrounds = [
  { label: "Navy", value: "navy", color: "#17224B", text: "#FFFFFF" },
  { label: "White", value: "light", color: "#FFFFFF", text: "#17224B" },
  { label: "Light gray", value: "muted", color: "#F5F5F5", text: "#17224B" },
  { label: "Dark gray", value: "dark", color: "#252525", text: "#FFFFFF" },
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
    <section aria-label="Firefly brand roles">
      <p>
        Primary is yellow, secondary is neutral, and tertiary is violet. Switch the card background to compare transparent
        text and outline buttons; yellow text belongs on dark surfaces.
      </p>
      <MpFormItem layout="vertical" size="sm" label="Card background">
        <MpRadioGroup
          value={background}
          aria-label="Card background"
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
        <h3 style={{ margin: "0 0 12px" }}>Violet selection and focus</h3>
        <MpSpace direction="column" block align="stretch" size={16}>
          <MpRadioGroup
            value={service}
            aria-label="Service selection"
            editMode="direct"
            onValueChange={next => setService(next === "visit" ? "visit" : "drive")}
          >
            <MpRadio editMode="direct" value="drive">Test drive</MpRadio>
            <MpRadio editMode="direct" value="visit">Visit</MpRadio>
          </MpRadioGroup>
          <MpCheckbox checked={agreement} editMode="direct" onValueChange={next => setAgreement(next === true)}>
            Receive service updates
          </MpCheckbox>
          <MpSwitch value={reminder} aria-label="Service reminder" onChange={next => setReminder(next === true)} />
          <MpSlider
            value={level}
            aria-label="Preference level"
            editMode="direct"
            onValueChange={next => {
              if (typeof next === "number") setLevel(next);
            }}
          />
          <MpInput
            value={contact}
            editMode="direct"
            aria-label="Firefly focus example"
            placeholder="Focus to see the violet border"
            onValueChange={next => setContact(next ?? "")}
          />
          <MpLink status="primary">View service details</MpLink>
        </MpSpace>
      </MpThemeProvider>
    </section>
  );
}
