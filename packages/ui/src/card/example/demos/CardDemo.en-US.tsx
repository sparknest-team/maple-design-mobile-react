import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return <section>
    <MpButton size="sm" onClick={() => setOpen(true)}>Edit delivery note</MpButton>
    <MpCard title="Delivery details" headingLevel={3} floating={open} onFloatingChange={setOpen}
      closeButtonAriaLabel="Close details"
      floatingContent={<label>Delivery note <MpInput editMode="direct" defaultValue="Ring the bell"/></label>}>
      Scheduled for Friday
    </MpCard>
  </section>;
}
