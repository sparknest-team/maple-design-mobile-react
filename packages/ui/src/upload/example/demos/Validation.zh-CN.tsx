import { useState } from 'react'
import type { UploadFileItem, UploadRejectedFile } from '@maple-design/ui-react/upload'

const reasons: Record<string, string> = {
  accept: '仅支持图片',
  'max-files': '最多选择 3 张图片',
  'max-file-size': '每张图片不能超过 2 MiB',
}

export default function Validation() {
  const [files, setFiles] = useState<UploadFileItem[]>([])
  const [feedback, setFeedback] = useState('')

  function handleRejected(items: UploadRejectedFile[]) {
    setFeedback(items.map((item) => `${item.file.name}: ${reasons[item.reason] || item.reason}`).join('; '))
  }

  return (
    <MpSpace direction="column">
      <p>最多选择 3 张图片，每张不超过 2 MiB；达到数量上限后，可删除一张再添加。</p>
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
