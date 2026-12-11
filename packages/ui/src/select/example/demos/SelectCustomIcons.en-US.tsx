import { useState } from "react";
const options = ["Eat", "Sleep"];
function IconSelect({
  large = false,
  placeholder,
}: {
  large?: boolean;
  placeholder: string;
}) {
  const [value, setValue] = useState("");
  const SelectedIcon =
    value === options[0] ? MIconCakeVariant : MIconWeatherNight;
  return (
    <MpSelect
      value={value}
      onValueChange={(next) => setValue(typeof next === "string" ? next : "")}
      variant="outline"
      placeholder={placeholder}
      aria-label={placeholder}
      prefix={
        <MIconGithub
          aria-hidden="true"
          style={{ marginRight: 6, fontSize: large ? "8vmin" : undefined }}
        />
      }
      suffix={
        <MIconGithub
          aria-hidden="true"
          style={{ marginLeft: 6, fontSize: large ? "12vmin" : undefined }}
        />
      }
      renderArrowIcon={({ focus }) => (
        <MIconChevronDown
          aria-hidden="true"
          style={{
            transition: "transform 300ms",
            transform: focus ? "rotate(180deg)" : undefined,
          }}
        />
      )}
      renderSelected={() => (
        <>
          <SelectedIcon
            aria-hidden="true"
            style={{ marginRight: 6, fontSize: large ? "8vmin" : undefined }}
          />
          <span>{value}</span>
        </>
      )}
    >
      {options.map((label, index) => {
        const OptionIcon = index === 0 ? MIconCakeVariant : MIconWeatherNight;
        return (
          <MpSelect.Option key={label} value={label} label={label}>
            <OptionIcon aria-hidden="true" style={{ marginRight: 6 }} />
            <span>{label}</span>
          </MpSelect.Option>
        );
      })}
    </MpSelect>
  );
}
export default function SelectCustomIcons() {
  return (
    <MpSpace direction="column" size={16}>
      <IconSelect placeholder="Custom icon" />
      <IconSelect large placeholder="Custom icon size" />
    </MpSpace>
  );
}
