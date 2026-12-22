import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <MpCheckbox checked={plain} onValueChange={next => setPlain(next === true)}>
        使用普通布局
      </MpCheckbox>
      <MpRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <MpCol span={24} md={8}>
          <label>取件人<MpInput editMode="direct" /></label>
        </MpCol>
        <MpCol span={24} md={16}>
          <label>配送备注<MpInput editMode="direct" /></label>
        </MpCol>
      </MpRow>
    </section>
  );
}
