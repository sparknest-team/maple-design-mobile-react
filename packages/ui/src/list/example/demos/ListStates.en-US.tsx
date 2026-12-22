import { useState } from "react";

export default function ListStates() {
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>
        Loading contacts
      </MpCheckbox>
      <MpList data={[]} loading={loading} empty={<p>No contacts yet</p>} />
    </div>
  );
}
