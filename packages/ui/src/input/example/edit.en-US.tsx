import { enUS } from "@maple-design/ui-react/locale";
import { useRef, useState } from "react";
import type { InputHandle } from "@maple-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("Sam");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <button type="button" onClick={() => editor.current?.select()}>Select name</button>
      <MpForm>
        <MpForm.Item label="Name">
          <MpInput instanceRef={editor} clearable emptyValue={null} editMode="popup" value={name} onChange={setName} />
        </MpForm.Item>
      </MpForm>
      <p>Saved name: {name ?? "Not provided"}</p>
    </MpLocaleProvider>
  );
}
