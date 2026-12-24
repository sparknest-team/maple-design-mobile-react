import { useState } from 'react'
import type { UploadFileItem, UploadRejectedFile } from '@maple-design/ui-react/upload'

const reasons: Record<string, string> = {
  accept: 'Images only',
  'max-files': 'Up to 3 images',
  'max-file-size': 'Up to 2 MiB per image',
}

export default function Validation() {
  const [files, setFiles] = useState<UploadFileItem[]>([])
  const [feedback, setFeedback] = useState('')

  function handleRejected(items: UploadRejectedFile[]) {
    setFeedback(items.map((item) => `${item.file.name}: ${reasons[item.reason] || item.reason}`).join('; '))
  }

  return (
    <MpSpace direction="column">
      <p>Choose up to 3 images, each no larger than 2 MiB. Remove an image to add another.</p>
      <MpUpload
        value={files}
        onValueChange={setFiles}
        listType="picture"
        accept="image/*"
        multiple
        maxFiles={3}
        maxFileSize={2 * 1024 * 1024}
        onRejected={handleRejected}
      />
      <p role="status">{feedback}</p>
    </MpSpace>
  )
}
