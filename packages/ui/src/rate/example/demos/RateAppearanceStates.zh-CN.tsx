import { useState } from "react";
export default function RateAppearanceStates() {
  const [disabledScore, setDisabledScore] = useState<number | null>(3);
  const [readOnlyScore, setReadOnlyScore] = useState<number | null>(3);
  return (
    <>
      <MpRate value={disabledScore} onValueChange={setDisabledScore} disabled />
      <MpRate value={readOnlyScore} onValueChange={setReadOnlyScore} readOnly />
    </>
  );
}
