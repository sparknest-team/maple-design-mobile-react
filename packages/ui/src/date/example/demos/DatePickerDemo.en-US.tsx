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
  const [windowLabel, setWindowLabel] = useState("Choose a date");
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
      <h3>Delivery date field</h3>
      <MpDate
        editMode="direct" name="deliveryDate" required
        aria-label="Delivery date field"
        openTriggerTarget="icon"
        value={day}
        onValueChange={(value) => {
          if (typeof value === "string") setDay(value);
        }}
      />
      <h3>Delivery window field</h3>
      <MpDateRange
        shortcuts={[{label: "Pre-holiday delivery", value: ["2026-12-18", "2026-12-23"]}]}
        previewShortcut
        rangeGrouping="endpoint"
        defaultValue={["2026-12-02", "2026-12-09"]}
        openTriggerTarget="icon"
        placeholder={["Earliest delivery date", "Latest delivery date"]}
      />
      <section aria-label="Reserved delivery dates">
        <h3>Reserved delivery dates</h3>
        <label><input type="checkbox" checked={reservationReadOnly} onChange={event => setReservationReadOnly(event.target.checked)} /> Read-only reservation</label>
        <MpDateRange editMode="popup" readOnly={reservationReadOnly} rangeGrouping="endpoint" aria-label="Reserved delivery dates" valueFormat="YYYY-MM-DD"
          renderExtra={() => <p>Use the confirmation button to save your changes.</p>}
          renderActions={({selectNow, nowDisabled}) => <button type="button" disabled={nowDisabled} onClick={selectNow}>Use today for this endpoint</button>}
          defaultValue={["2026-12-02", "2026-12-09"]} emptyValue={() => null} emptyText="No reservation" />
      </section>
      <h3>Delivery month</h3>
      <MpDate
        aria-label="Delivery month"
        type="month"
        panelType="picker"
        dateFields={["year", "month"]}
        defaultValue="2026-12"
        datePickerProps={deliveryMonthOptions}
        pickerProps={{ optionHeight: 32 }}
      />
      <h3>Delivery date</h3>
      <MpDatePicker
        value={day}
        renderDate={({ year, month, date }) => <span>Delivery day {year}-{month}-{date}</span>}
        valueFormat="YYYY-MM-DD"
        onChange={(value) => {
          if (typeof value === "string") setDay(value);
        }}
      />
      <output>{day}</output>
      <h3>Pickup time</h3>
      <MpDatePicker showTime value={pickup} disableConfirm={false}
        pickerProps={{ optionCount: 3, optionHeight: 32 }}
        onChange={value => { if (typeof value === "string") setPickup(value); }}
      />
      <output>{pickup}</output>
      <h3>Delivery window</h3>
      <label>
        <input type="checkbox" checked={byEndpoint} onChange={event => setByEndpoint(event.target.checked)} />
        Edit start and end separately
      </label>
      <label>
        <input type="checkbox" checked={swipePages} onChange={event => setSwipePages(event.target.checked)} />
        Swipe to change months
      </label>
      <MpDateRangePicker
        datePickerProps={{
          touchable: swipePages,
          color: "#356648",
          titleColor: "#dcece2",
          hint: "Choose your delivery window",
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
      <h3>Budget quarters</h3>
      <MpDateRangePicker type="quarter" defaultPickerValue={["2026-01", "2027-01"]}
        rangeGrouping="part" disableConfirm={false}
        renderExtra={() => <p>Choose the first and last budget quarters.</p>}
        renderActions={({confirm, disabled}) => <button type="button" disabled={disabled} onClick={confirm}>Save budget quarters</button>}
        onChange={value => {
          if (Array.isArray(value)) setQuarters(value.join(" – "));
        }}
      />
      <output>{quarters || "Choose a start and end quarter"}</output>
      <h3>Appointment time</h3>
      <label>
        <input type="checkbox" checked={exchangeTime} onChange={event => setExchangeTime(event.target.checked)} />
        Move times with dates when reversing the range
      </label>
      <label>
        <input type="checkbox" checked={appointmentByEndpoint} onChange={event => setAppointmentByEndpoint(event.target.checked)} />
        Edit appointment endpoints separately with half-hour choices
      </label>
      <MpDateRangePicker
        rangeGrouping={appointmentByEndpoint ? "endpoint" : "part"}
        exchangeTime={exchangeTime}
        value={appointment}
        presentation="picker"
        dateFields={["month", "day"]}
        timeFields={["hour", "minute"]}
        showTime
        disableConfirm={false}
        shortcuts={[
          {
            label: "Morning delivery",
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
