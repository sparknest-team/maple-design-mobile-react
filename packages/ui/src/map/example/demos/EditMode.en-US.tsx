import { useState } from "react";
import type { MapValue } from "@maple-design/ui-react";

type InteractionMode = "editable" | "readonly" | "disabled" | "read-pretty";
type TriggerEditMode = "direct" | "popup";

export default function EditModeDemo() {
  const [interactionMode, setInteractionMode] = useState<InteractionMode>("editable");
  const [editMode, setEditMode] = useState<TriggerEditMode>("popup");
  const [showEditButton, setShowEditButton] = useState(true);
  const [location, setLocation] = useState<MapValue | null>({
    longitude: 121.473701,
    latitude: 31.230416,
    name: "People's Square",
    address: "200 Renmin Avenue, Huangpu District, Shanghai",
    province: "Shanghai",
    city: "Shanghai",
  });

  const isDisabled = interactionMode === "disabled";
  const isReadonly = interactionMode === "readonly";
  const isReadPretty = interactionMode === "read-pretty";
  const isMapReadonly = interactionMode === "readonly" || interactionMode === "read-pretty";

  const modeHint =
    interactionMode === "disabled"
      ? "Disabled: both MapSelect and inline Map lock all interactions."
      : interactionMode === "readonly"
        ? "Readonly: inline Map remains pannable/zoomable for viewing, while location updates, locate, and address editing are blocked; MapSelect keeps display text without opening the sheet."
        : interactionMode === "read-pretty"
          ? "Read-pretty: MapSelect switches to pure read presentation while inline Map stays in readonly viewing mode."
          : editMode === "popup"
            ? "Editable (popup): renders as a borderless reference row with a right arrow; tap to open the bottom picker sheet (standard EditorPanel header and footer actions)."
            : "Editable (direct): renders as a standard bordered field trigger; tap to open the bottom picker sheet, while inline Map supports search, drag-to-pick, and address fine-tuning.";

  return (
    <MpSpace direction="column" align="stretch">
      <MpSpace wrap align="center">
        <span>Interaction state:</span>
        <MpRadioGroup
          aria-label="Interaction state"
          variant="enclosed"
          size="sm"
          value={interactionMode}
          onChange={next => setInteractionMode(next as InteractionMode)}
          options={[
            { label: "Editable", value: "editable" },
            { label: "Readonly", value: "readonly" },
            { label: "Disabled", value: "disabled" },
            { label: "Read-pretty", value: "read-pretty" },
          ]}
        />
      </MpSpace>

      <MpSpace wrap align="center">
        <span>MapSelect editMode:</span>
        <MpRadioGroup
          aria-label="MapSelect edit trigger mode"
          variant="enclosed"
          size="sm"
          disabled={interactionMode !== "editable"}
          value={editMode}
          onChange={next => setEditMode(next as TriggerEditMode)}
          options={[
            { label: "direct", value: "direct" },
            { label: "popup", value: "popup" },
          ]}
        />
        <MpSpace align="center" size={8}>
          <span>Address edit button:</span>
          <MpSwitch
            aria-label="Show address edit button"
            value={showEditButton}
            onChange={next => setShowEditButton(next === true)}
          />
        </MpSpace>
      </MpSpace>

      <p role="status">
        {modeHint} Current location:{" "}
        {location
          ? `${location.name ? `${location.name} · ` : ""}${location.address || "-"}`
          : "None"}
      </p>

      <MpMapSelect
        value={location}
        onChange={setLocation}
        editMode={editMode}
        disabled={isDisabled}
        readOnly={isReadonly}
        readPretty={isReadPretty}
        showEditButton={showEditButton}
        showName
        clearable
        emptyValue={null}
        placeholder="Select location"
      />

      <MpMap
        value={location}
        onChange={setLocation}
        disabled={isDisabled}
        readOnly={isMapReadonly}
        showEditButton={showEditButton}
        showName
        style={{ height: 300 }}
      />
    </MpSpace>
  );
}
