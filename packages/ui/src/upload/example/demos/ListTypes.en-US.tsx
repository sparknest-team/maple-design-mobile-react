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

export default function ListTypes() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const [listType, setListType] = useState<NonNullable<UploadProps['listType']>>('picture')

  return (
    <MpSpace className="upload-list-type-demo" direction="column">
      <MpForm>
        <MpFormItem label="List type">
          <MpRadioGroup
            value={listType}
            aria-label="List type"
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
      <p>
        Switch the layout while keeping the same file list. Add or remove images, then switch again; preview remains
        available.
      </p>
      <MpUpload
        value={files}
        onChange={setFiles}
        listType={listType}
        accept="image/*"
        multiple
        imageFit="contain"
      />
      <p role="status">Selected images: {files.length}</p>
    </MpSpace>
  )
}
