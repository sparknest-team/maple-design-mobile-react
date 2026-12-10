import { useId, useState } from "react";

export default function FormDetailsCustomHelp() {
  const [showHelper, setShowHelper] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const tipId = useId();
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={showHelper} onValueChange={checked => setShowHelper(Boolean(checked))}>
        Show delivery helper
      </MpCheckbox>
      <MpFormDetails errorMessage="Enter an order reference.">
        {showHelper && (
          <div style={{ display: "grid", gap: 6 }}>
            <MpButton
              size="sm"
              variant="outline"
              aria-expanded={expanded}
              aria-controls={tipId}
              onClick={() => setExpanded(value => !value)}
            >
              Delivery instructions
            </MpButton>
            <p id={tipId} hidden={!expanded} style={{ margin: 0 }}>
              Include a door code if access is restricted.
            </p>
          </div>
        )}
      </MpFormDetails>
    </MpSpace>
  );
}
