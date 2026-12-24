import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateWithFormItem() {
  const [birthday, setBirthday] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <MpForm editMode="popup" model={{ birthday }}>
        <MpFormItem field="birthday" label="Birthday" required>
          <MpDate value={birthday} onValueChange={setBirthday} placeholder="Select" clearable />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
