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

export default function Media() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const [enabled, setEnabled] = useState(true)

  return (
    <MpSpace direction="column">
      <MpCheckbox checked={enabled} onValueChange={(next) => setEnabled(next === true)}>
        Enable built-in preview
      </MpCheckbox>
      <MpUpload
        value={files}
        onValueChange={setFiles}
        listType="picture"
        accept="image/*,video/*"
        multiple
        preview={enabled}
      />
    </MpSpace>
  )
}
