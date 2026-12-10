import { enUS } from "@maple-design/ui-react/locale";

export default function InputTagMaxVisible() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpInputTag
        aria-label="Show three regions"
        placeholder="Please Enter"
        defaultValue={["one", "two", "three", "four"]}
        maxTagCount={3}
        tagNowrap
        clearable
      />
    </MpLocaleProvider>
  );
}
