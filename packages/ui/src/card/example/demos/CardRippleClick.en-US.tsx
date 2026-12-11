import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CardRippleClick() {
  const [views, setViews] = useState(0);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpCard ripple hoverable role="button" tabIndex={0} aria-label="Record a view"
          title="View shipment status"
          onClick={() => setViews(total => total + 1)}
          onKeyDown={event => {
            if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              event.currentTarget.click();
            }
          }}>
          Click the card or activate it with the keyboard.
        </MpCard>
        <output aria-live="polite">Views {views}</output>
      </div>
    </MpLocaleProvider>
  );
}
