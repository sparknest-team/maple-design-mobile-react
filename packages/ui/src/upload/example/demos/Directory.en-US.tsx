import { enUS } from "@maple-design/ui-react/locale";

export default function Directory() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  return (
    <section>
      <p>Files are read locally. You can also select individual files below.</p>
      <p>Select a folder</p>
      <MpUpload aria-label="Choose an attachment directory" directory multiple autoUpload={false} resolveType="file" />
      <p>Select multiple files</p>
      <MpUpload aria-label="Choose multiple attachments" multiple autoUpload={false} resolveType="file" />
    </section>
  );
}
