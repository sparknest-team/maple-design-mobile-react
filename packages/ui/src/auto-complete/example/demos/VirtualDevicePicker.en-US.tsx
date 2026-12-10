import { useState } from "react";

const options = Array.from({ length: 500 }, (_, index) => ({
  value: `device-${index + 1}`,
  label: `Device ${index + 1}`,
}));

export default function VirtualDevicePicker() {
  const [value, setValue] = useState<string | null>("");
  return (
    <MpAutoComplete
      value={value}
      onValueChange={setValue}
      options={options}
      shouldOpen={() => true}
      virtualListProps={{ height: 180 }}
      placeholder="Search 500 devices"
      aria-label="Search 500 devices"
    />
  );
}
