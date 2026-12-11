import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <label>
        <input type="checkbox" checked={plain} onChange={event => setPlain(event.target.checked)} />
        Use plain layout
      </label>
      <MpRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <MpCol span={24} md={8}>
          <label>Recipient<input /></label>
        </MpCol>
        <MpCol span={24} md={16}>
          <label>Delivery notes<input /></label>
        </MpCol>
      </MpRow>
    </section>
  );
}
