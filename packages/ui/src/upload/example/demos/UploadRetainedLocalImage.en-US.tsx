import { Activity, useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function UploadRetainedLocalImage() {
  const [hidden, setHidden] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpButton variant="outline" onClick={() => setHidden(value => !value)}>
          {hidden ? "Show receipt upload" : "Hide receipt upload"}
        </MpButton>
        <Activity mode={hidden ? "hidden" : "visible"}>
          <MpUpload editMode="direct" aria-label="Local receipt upload" listType="picture"
            accept="image/*" autoUpload={false} resolveType="object-url" />
        </Activity>
      </MpSpace>
    </MpLocaleProvider>
  );
}
