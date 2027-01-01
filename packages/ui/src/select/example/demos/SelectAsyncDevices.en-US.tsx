import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function SelectAsyncDevices() {
  const [editMode, setEditMode] = useState<"popup" | "direct">("popup");
  const [notice, setNotice] = useState("");
  const [value, setValue] = useState<SelectProps["value"]>([2]);
  const [options, setOptions] = useState<
    { id: number; name: string; disabled: boolean }[]
  >([]);
  const [loading, setLoading] = useState(false);
  async function load() {
    setLoading(true);
    try {
      setOptions(
        await Promise.resolve(
          Array.from({ length: 200 }, (_, index) => ({
            id: index + 1,
            name: `Device ${index + 1}`,
            disabled: index === 3,
          })),
        ),
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <MpSpace direction="column" size={16}>
      <MpRadioGroup
        value={editMode}
        onChange={(next) =>
          setEditMode(next === "popup" ? "popup" : "direct")
        }
        aria-label="Presentation"
      >
        <MpRadio value="direct">inline</MpRadio>
        <MpRadio value="popup">popup</MpRadio>
      </MpRadioGroup>
      <MpButton onClick={load}>Load devices</MpButton>
      <MpSelect
        value={value}
        editMode={editMode}
        options={options}
        loading={loading}
        fieldNames={{ label: "name", value: "id" }}
        virtualListProps={{ height: 180 }}
        limit={3}
        multiple
        filterable
        clearable
        placeholder="Choose up to three devices"
        onExceedLimit={() =>
          setNotice(
            "Choose at most three devices. Remove one before adding another.",
          )
        }
        onChange={(next) => {
          setValue(next);
          setNotice("");
        }}
        aria-label="Choose up to three devices"
      />
      <p role="note">
        {editMode === "popup"
          ? "Check devices, then Confirm to save. Cancel discards the draft."
          : "Menu selections save immediately. Device 4 is disabled."}
      </p>
      <p role="status" aria-live="polite">
        {notice || `Selected: ${Array.isArray(value) ? value.length : 0} / 3`}
      </p>
      <p>
        Committed IDs: {JSON.stringify(value, null, 2)}. IDs display before
        loading; labels resolve automatically afterwards.
      </p>
    </MpSpace>
  );
}
