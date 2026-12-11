import { useRef } from "react";
import type { UploadFileItem, UploadInstance } from "@maple-design/ui-react/upload";

function image(background: string) {
  return "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">' +
    '<rect width="240" height="160" fill="' + background + '"/></svg>',
  );
}

const files: UploadFileItem[] = [
  { uid: "blue", name: "Blue receipt", type: "image/svg+xml", url: image("#4172c9"), status: "success", percent: 100 },
  { uid: "green", name: "Green receipt", url: image("#16845c"), status: "success", percent: 100 },
];
const external: UploadFileItem = {
  uid: "orange", name: "Orange receipt", url: image("#c26825"), status: "success", percent: 100,
};
export default function UploadExactPreview() {
  const upload = useRef<UploadInstance>(null);
  return (
    <MpSpace direction="column" size={12}>
      <MpUpload ref={upload} aria-label="Receipt images" value={files} listType="picture"
        showUploadButton={false} showRemoveButton={false} readOnly />
      <MpSpace wrap size={8}>
        <MpButton variant="outline" onClick={() => upload.current?.preview(files[1])}>Preview the green image</MpButton>
        <MpButton variant="outline" onClick={() => upload.current?.preview(external)}>Preview the external image</MpButton>
      </MpSpace>
    </MpSpace>
  );
}
