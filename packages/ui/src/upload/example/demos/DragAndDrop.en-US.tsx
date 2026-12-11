import { enUS } from "@maple-design/ui-react/locale";

export default function DragAndDrop() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  return <MpUpload aria-label="Image attachments" draggable multiple accept="image/*" listType="picture"
    autoUpload={false} />;
}
