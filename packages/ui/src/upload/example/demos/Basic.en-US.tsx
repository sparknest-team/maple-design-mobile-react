import { enUS } from "@maple-design/ui-react/locale";

export default function Basic() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  return <MpUpload aria-label="Expense attachments" multiple autoUpload={false} resolveType="file" />;
}
