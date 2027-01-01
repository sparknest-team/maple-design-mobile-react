import { useState } from "react";
import type { PeopleSelectProps, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = Array.from({ length: 20 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return { value: `demo-${number}`, label: `Test person ${number} (demo-${number})` };
});

const loadPeople: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown> = async (query, { signal }) => {
  const keyword = query.trim().toLowerCase();
  if (!keyword) {
    return [];
  }

  await new Promise<void>((resolve) => setTimeout(resolve, 150));
  if (signal.aborted) {
    return [];
  }

  return people.filter((person) => person.label.toLowerCase().includes(keyword));
};

export default function PopupSearch() {
  const [open, setOpen] = useState(false);
  const [personId, setPersonId] = useState<PeopleSelectValue>(null);
  const [reason, setReason] = useState("");

  return (
    <>
      <MpButton onClick={() => setOpen(true)}>Open people search</MpButton>

      <MpPopup open={open} onOpenChange={setOpen} placement="bottom" lockScroll>
        <section style={{ display: "grid", gap: 16, padding: 16, textAlign: "start" }}>
          <h3 style={{ margin: 0 }}>Reassign handler</h3>
          <p style={{ margin: 0 }}>Type &ldquo;Test&rdquo; to find 20 sample people.</p>
          <MpPeopleSelect
            value={personId}
            onChange={setPersonId}
            editMode="direct"
            options={loadPeople}
            searchDelay={0}
            aria-label="New handler"
            placeholder="Search sample people"
          />
          <MpTextarea
            value={reason}
            onChange={(next) => setReason(next ?? "")}
            editMode="direct"
            rows={3}
            aria-label="Reason for reassignment"
            placeholder="Enter a reason for reassignment"
          />
          <output aria-live="polite">Selected person ID {(typeof personId === "string" && personId) || "None"}</output>
          <MpButton onClick={() => setOpen(false)}>Close</MpButton>
        </section>
      </MpPopup>
    </>
  );
}
