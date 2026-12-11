import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return <section>
    <button type="button" onClick={() => setOpen(true)}>Edit delivery note</button>
    <MpCard title="Delivery details" headingLevel={3} floating={open} onFloatingChange={setOpen}
      closeButtonAriaLabel="Close details"
      floatingContent={<label>Delivery note <input defaultValue="Ring the bell"/></label>}>
      Scheduled for Friday
    </MpCard>
  </section>;
}
