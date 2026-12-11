import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeDemo() {
  const [window, setWindow] = useState<TimeRangeModelValue>(["22:00", "02:00"]);
  const [savedHours, setSavedHours] = useState("");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpTimeRange
        aria-label="跨午夜服务时段"
        value={window}
        onValueChange={setWindow}
        clearable
        emptyValue={() => []}
        rangeGrouping="endpoint"
        format="HH:mm"
        step={{ minute: 30 }}
        showNextDay
        showNowButton={false}
      />
      <form
        onSubmit={event => {
          event.preventDefault();
          const hours = new FormData(event.currentTarget).getAll("openingHours");
          setSavedHours(hours.join(" – "));
        }}
      >
        <MpSpace direction="column" size={8} style={{ width: "100%" }}>
          <MpTimeRange
            name="openingHours"
            required
            editMode="direct"
            rangeGrouping="endpoint"
            inputEditable
            format="HH:mm"
            defaultValue={["09:00", "17:30"]}
            renderSeparator={() => <span>至</span>}
            placeholder={["营业开始时间", "营业结束时间"]}
          />
          <MpButton htmlType="submit" status="primary">保存时段</MpButton>
          <output>{savedHours}</output>
        </MpSpace>
      </form>
      <output>{window?.join(" – ")}</output>
    </MpSpace>
  );
}
