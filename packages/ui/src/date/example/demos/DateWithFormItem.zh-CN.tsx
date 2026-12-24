import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateWithFormItem() {
  const [birthday, setBirthday] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <MpForm editMode="popup" model={{ birthday }}>
        <MpFormItem field="birthday" label="生日" required>
          <MpDate value={birthday} onValueChange={setBirthday} placeholder="请选择" clearable />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
