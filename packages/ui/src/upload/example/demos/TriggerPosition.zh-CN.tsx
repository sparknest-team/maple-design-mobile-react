import { useState } from 'react'
import type { UploadFileItem, UploadProps } from '@maple-design/ui-react/upload'

const initialFiles: UploadFileItem[] = [
  {
    uid: 'sample-image',
    name: 'landscape.svg',
    type: 'image/svg+xml',
    url:
      'data:image/svg+xml,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" fill="#e0e7ff"/><circle cx="180" cy="42" r="20" fill="#fbbf24"/><path d="M0 160L80 50L150 140L190 90L240 160Z" fill="#6750a4"/></svg>',
      ),
    status: 'success',
    percent: 100,
  },
]

export default function TriggerPosition() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const [listType, setListType] = useState<NonNullable<UploadProps['listType']>>('picture')
  const [triggerPosition, setTriggerPosition] = useState<NonNullable<UploadProps['triggerPosition']>>('after')

  return (
    <MpSpace className="upload-trigger-position-demo" direction="column">
      <MpForm>
        <MpFormItem label="入口位置">
          <MpRadioGroup
            value={triggerPosition}
            aria-label="入口位置"
            onChange={(next) => {
              if (next === 'before' || next === 'after') {
                setTriggerPosition(next)
              }
            }}
          >
            <MpRadio value="before">文件列表之前</MpRadio>
            <MpRadio value="after">文件列表之后</MpRadio>
          </MpRadioGroup>
        </MpFormItem>
        <MpFormItem label="列表类型">
          <MpRadioGroup
            value={listType}
            aria-label="列表类型"
            onChange={(next) => {
              if (next === 'text' || next === 'picture' || next === 'picture-card') {
                setListType(next)
              }
            }}
          >
            <MpRadio value="text">text</MpRadio>
            <MpRadio value="picture">picture</MpRadio>
            <MpRadio value="picture-card">picture-card</MpRadio>
          </MpRadioGroup>
        </MpFormItem>
      </MpForm>
      <MpUpload
        value={files}
        onChange={setFiles}
        triggerPosition={triggerPosition}
        listType={listType}
        accept="image/*"
        multiple
      />
      <p role="status">已选文件: {files.length}</p>
    </MpSpace>
  )
}
