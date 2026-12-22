import { useState } from "react";
import type { DatePickerOptions } from "@maple-design/ui-react/date";

const deliveryMonthOptions: DatePickerOptions = {
  pickerProps: { optionCount: 3, optionHeight: 24 },
};

export default function DeliveryDates() {
  const [pickup, setPickup] = useState("2026-12-02 08:10:00");
  const [day, setDay] = useState("2026-12-02");
  const [swipePages, setSwipePages] = useState(true);
  const [byEndpoint, setByEndpoint] = useState(false);
  const [windowLabel, setWindowLabel] = useState("请选择日期");
  const [quarters, setQuarters] = useState("");
  const [reservationReadOnly, setReservationReadOnly] = useState(false);
  const [appointmentByEndpoint, setAppointmentByEndpoint] = useState(false);
  const [exchangeTime, setExchangeTime] = useState(false);
  const [appointment, setAppointment] = useState([
    "2026-12-02 08:10:00",
    "2026-12-02 10:30:00",
  ]);
  return (
    <section>
      <h3>配送日期输入</h3>
      <MpDate
        editMode="direct" name="deliveryDate" required
        aria-label="配送日期输入"
        openTriggerTarget="icon"
        value={day}
        onValueChange={(value) => {
          if (typeof value === "string") setDay(value);
        }}
      />
      <h3>配送范围输入</h3>
      <MpDateRange
        shortcuts={[{label: "节前配送", value: ["2026-12-18", "2026-12-23"]}]}
        previewShortcut
        rangeGrouping="endpoint"
        defaultValue={["2026-12-02", "2026-12-09"]}
        openTriggerTarget="icon"
        placeholder={["最早配送日期", "最晚配送日期"]}
      />
      <section aria-label="已预约的配送日期">
        <h3>已预约的配送日期</h3>
        <MpCheckbox checked={reservationReadOnly} onValueChange={next => setReservationReadOnly(next === true)}>只读预约</MpCheckbox>
        <MpDateRange editMode="popup" readOnly={reservationReadOnly} rangeGrouping="endpoint" aria-label="已预约的配送日期" valueFormat="YYYY-MM-DD"
          renderExtra={() => <p>通过底部确认按钮保存更改。</p>}
          renderActions={({selectNow, nowDisabled}) => <MpButton size="sm" disabled={nowDisabled} onClick={selectNow}>将当前端点设为今天</MpButton>}
          defaultValue={["2026-12-02", "2026-12-09"]} emptyValue={() => null} emptyText="暂无预约" />
      </section>
      <h3>配送月份</h3>
      <MpDate
        aria-label="配送月份"
        type="month"
        interactiveMode="picker"
        dateFields={["year", "month"]}
        defaultValue="2026-12"
        datePickerProps={deliveryMonthOptions}
        pickerProps={{ optionHeight: 32 }}
      />
      <h3>配送日期</h3>
      <MpDatePicker
        value={day}
        renderDate={({ year, month, date }) => <span>配送日 {year}年{month}月{date}日</span>}
        valueFormat="YYYY-MM-DD"
        onChange={(value) => {
          if (typeof value === "string") setDay(value);
        }}
      />
      <output>{day}</output>
      <h3>取件时间</h3>
      <MpDatePicker showTime value={pickup} disableConfirm={false}
        pickerProps={{ optionCount: 3, optionHeight: 32 }}
        onChange={value => { if (typeof value === "string") setPickup(value); }}
      />
      <output>{pickup}</output>
      <h3>配送时段</h3>
      <MpCheckbox checked={byEndpoint} onValueChange={next => setByEndpoint(next === true)}>
        分别编辑起止日期
      </MpCheckbox>
      <MpCheckbox checked={swipePages} onValueChange={next => setSwipePages(next === true)}>
        滑动切换月份
      </MpCheckbox>
      <MpDateRangePicker
        datePickerProps={{
          touchable: swipePages,
          color: "#356648",
          titleColor: "#dcece2",
          hint: "选择配送日期范围",
          buttonElevation: 3,
        }}
        rangeGrouping={byEndpoint ? "endpoint" : "part"}
        defaultPickerValue="2026-12-02"
        valueFormat="YYYY-MM-DD"
        onChange={(value) => {
          if (Array.isArray(value)) setWindowLabel(value.join(" – "));
        }}
      />
      <output>{windowLabel}</output>
      <h3>预算季度</h3>
      <MpDateRangePicker type="quarter" defaultPickerValue={["2026-01", "2027-01"]}
        rangeGrouping="part" disableConfirm={false}
        renderExtra={() => <p>选择预算的起止季度。</p>}
        renderActions={({confirm, disabled}) => <MpButton size="sm" disabled={disabled} onClick={confirm}>保存预算季度</MpButton>}
        onChange={value => {
          if (Array.isArray(value)) setQuarters(value.join(" – "));
        }}
      />
      <output>{quarters || "请选择起止季度"}</output>
      <h3>预约时段</h3>
      <MpCheckbox checked={exchangeTime} onValueChange={next => setExchangeTime(next === true)}>
        反向选择时，时刻跟随日期交换
      </MpCheckbox>
      <MpCheckbox checked={appointmentByEndpoint} onValueChange={next => setAppointmentByEndpoint(next === true)}>
        分别编辑预约起止时间，按半小时快选
      </MpCheckbox>
      <MpDateRangePicker
        rangeGrouping={appointmentByEndpoint ? "endpoint" : "part"}
        exchangeTime={exchangeTime}
        value={appointment}
        interactiveMode="picker"
        dateFields={["month", "day"]}
        timeFields={["hour", "minute"]}
        showTime
        disableConfirm={false}
        shortcuts={[
          {
            label: "上午配送",
            value: ["2026-12-02 09:00:00", "2026-12-02 11:00:00"],
          },
        ]}
        onChange={(value) => {
          if (
            Array.isArray(value) &&
            value.every((part): part is string => typeof part === "string")
          )
            setAppointment(value);
        }}
      />
      <output>{appointment.join(" – ")}</output>
    </section>
  );
}
