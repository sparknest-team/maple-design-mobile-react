import { enUS } from "@maple-design/ui-react/locale";

const regions = [
  { text: "North district", value: "north", children: [
    { text: "Airport depot", value: "airport" },
    { text: "Central depot", value: "central" },
  ] },
  { text: "South district", value: "south", children: [
    { text: "Park depot", value: "park" },
    { text: "Rail station depot", value: "rail" },
  ] },
];

export default function CascadingDepots() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpPicker columns={regions} cascade defaultValue={["north", "airport"]} title="Delivery depots"
        columnLabels={["District", "Depot"]} />
    </MpLocaleProvider>
  );
}
