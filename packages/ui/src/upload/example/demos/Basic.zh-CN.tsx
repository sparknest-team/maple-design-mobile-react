import { useState } from 'react'
import type { UploadFileItem } from '@maple-design/ui-react/upload'

export default function Basic() {
  const [files, setFiles] = useState<UploadFileItem[]>([])

  return <MpUpload value={files} onValueChange={setFiles} multiple />
}
