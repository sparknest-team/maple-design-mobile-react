import { useState } from "react";

export default function CountToFloor() {
  const [precision, setPrecision] = useState(9);
  return (
    <MpSpace direction="column">
      <p>Small value: -1.234e-7</p>
      <MpCountTo from={-1.234e-7} to={-1.234e-7} precision={precision} autoStart={false} />
      <MpButton onClick={() => setPrecision(value => value === 9 ? 8 : 9)}>Toggle precision</MpButton>
      <p role="status">Precision: {precision}. Changes formatting without replay.</p>
      <p>Large value, precision -23:</p>
      <MpCountTo from={-1.234e24} to={-1.234e24} precision={-23} autoStart={false} />
      <p>Floor toward negative infinity:</p>
      <MpCountTo from={-12.351} to={-12.351} precision={2} autoStart={false} />
    </MpSpace>
  );
}
