import { useState } from "react";

export default function ListStates() {
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <label>
        <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
        Loading contacts
      </label>
      <MpList data={[]} loading={loading} empty={<p>No contacts yet</p>} />
    </div>
  );
}
