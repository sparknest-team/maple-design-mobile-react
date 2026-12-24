import { useState } from 'react'
import type { UploadFileItem } from '@maple-design/ui-react/upload'

export default function Directory() {
  const [files, setFiles] = useState<UploadFileItem[]>([])

  return (
    <MpSpace direction="column">
      <p>
        Select a folder to list its files locally. Directory support depends on the browser and device; multiple
        selection is available as a fallback.
      </p>
      <p>Select a directory</p>
      <MpUpload value={files} onValueChange={setFiles} directory multiple />
      <p>Select multiple files</p>
      <MpUpload multiple />
    </MpSpace>
  )
}
