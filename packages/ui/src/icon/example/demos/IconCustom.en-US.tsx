import { useState } from "react";
import { IconProvider } from "@maple-design/ui-react/icon";

const icons = { IconInfoCircle: MIconInfoCircle };

export default function IconCustom() {
  const [custom, setCustom] = useState(true);

  return (
    <IconProvider icons={icons}>
      <MpSpace direction="column" size={12}>
        <MpCheckbox checked={custom} onValueChange={checked => setCustom(Boolean(checked))}>
          Use custom artwork
        </MpCheckbox>
        <MpIcon
          name="info-circle"
          size={40}
          color="currentColor"
          role="img"
          aria-label={custom ? "Custom diamond icon" : "Information"}
        >
          {custom && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M12 2 22 12 12 22 2 12Z" />
              <path d="M8 12h8M12 8v8" />
            </svg>
          )}
        </MpIcon>
      </MpSpace>
    </IconProvider>
  );
}
