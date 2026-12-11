import { enUS } from "@maple-design/ui-react/locale";

const columns = [
  [{ text: "Monday", value: "mon" }, { text: "Tuesday", value: "tue" }],
  [{ text: "Morning", value: "am" }, { text: "Afternoon", value: "pm" }],
  [{ text: "Home delivery", value: "home" }, { text: "Store pickup", value: "pickup" }],
];

export default function IndependentDeliveryColumns() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpPicker columns={columns} defaultValue={["mon", "pm", "home"]} title="Schedule delivery"
        columnLabels={["Weekday", "Time slot", "Method"]} />
    </MpLocaleProvider>
  );
}
