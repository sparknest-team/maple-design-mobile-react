import { useState } from "react";

export default function Labels() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>Customize button text</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork"
        confirmButtonText="Continue" cancelButtonText="Exit" />
    </>
  );
}
