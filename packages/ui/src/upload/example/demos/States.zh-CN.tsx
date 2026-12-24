import { useState } from 'react'
import type { UploadFileItem } from '@maple-design/ui-react/upload'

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

export default function States() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const [state, setState] = useState('editable')

  return (
    <MpSpace direction="column">
      <MpForm>
        <MpFormItem label="交互状态">
          <MpRadioGroup value={state} aria-label="交互状态" onValueChange={(next) => setState(String(next ?? 'editable'))}>
            <MpRadio value="editable">可编辑</MpRadio>
            <MpRadio value="readonly">只读</MpRadio>
            <MpRadio value="disabled">禁用</MpRadio>
            <MpRadio value="reading">纯阅读</MpRadio>
          </MpRadioGroup>
        </MpFormItem>
      </MpForm>
      <MpUpload
        value={files}
        onValueChange={setFiles}
        listType="picture"
        accept="image/*"
        multiple
        readOnly={state === 'readonly'}
        disabled={state === 'disabled'}
        readPretty={state === 'reading'}
      />
      <p role="status">已选文件: {files.length}</p>
    </MpSpace>
  )
}
