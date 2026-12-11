export default function FormFieldPanelActions() {
  return (
    <MpSpace direction="column" size={16}>
      <MpDatePicker
        defaultValue="2026-10-20 09:30:00"
        showTime
        disableConfirm={false}
        presentation="calendarPicker"
      />
      <MpDatePicker
        defaultValue="2026-10-20 09:30:00"
        showTime
        disableConfirm={false}
        presentation="calendarPicker"
        renderActions={({ selectNow, nowDisabled, confirm, disabled }) => (
          <>
            <MpButton variant="text" disabled={nowDisabled} onClick={selectNow}>
              Now
            </MpButton>
            <MpButton disabled={disabled} onClick={confirm}>
              Done
            </MpButton>
          </>
        )}
      />
    </MpSpace>
  );
}
