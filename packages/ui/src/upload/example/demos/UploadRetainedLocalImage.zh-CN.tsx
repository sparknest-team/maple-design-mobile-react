import { Activity, useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function UploadRetainedLocalImage() {
  const [hidden, setHidden] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column" size={12}>
        <MpButton variant="outline" onClick={() => setHidden(value => !value)}>
          {hidden ? "恢复收据上传区" : "隐藏收据上传区"}
        </MpButton>
        <Activity mode={hidden ? "hidden" : "visible"}>
          <MpUpload editMode="direct" aria-label="本地收据上传" listType="picture"
            accept="image/*" autoUpload={false} resolveType="object-url" />
        </Activity>
      </MpSpace>
    </MpLocaleProvider>
  );
}
