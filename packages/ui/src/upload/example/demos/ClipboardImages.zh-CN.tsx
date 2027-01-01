import { useState, type ClipboardEvent } from 'react'
import { useUploader, type UploadFileItem } from '@maple-design/ui-react/upload'

const rejectionMessages: Record<string, string> = {
  'max-files': '最多接收 3 张图片',
  'max-file-size': '单张图片不能超过 1 MiB',
  accept: '仅支持图片文件',
}

export default function ClipboardImages() {
  const [files, setFiles] = useState<UploadFileItem[]>([])
  const [message, setMessage] = useState('')

  const uploader = useUploader({
    value: files,
    onChange: (next) => setFiles(next ?? []),
    accept: 'image/*',
    maxFiles: 3,
    maxFileSize: 1024 * 1024,
    autoUpload: false,
    onRejected: (rejected) => {
      setMessage(rejected.map((item) => rejectionMessages[item.reason] ?? '文件未能读取，请重新选择').join(', '))
    },
  })

  function paste(event: ClipboardEvent<HTMLTextAreaElement>) {
    const incoming = Array.from(event.clipboardData?.files ?? [])
    if (!incoming.length) {
      return
    }
    event.preventDefault()
    setMessage('')
    void uploader.addFiles(incoming)
  }

  function addExample() {
    setMessage('')
    void uploader.addFiles([
      new File(['<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"/>'], 'local-example.svg', {
        type: 'image/svg+xml',
      }),
    ])
  }

  function reset() {
    uploader.reset()
    setMessage('')
  }

  return (
    <MpSpace direction="column">
      <p>将剪贴板图片粘贴到输入区。最多 3 张，每张不超过 1 MiB；只读取文件，不上传。普通文本粘贴仍按原生输入处理。</p>
      <MpTextarea placeholder="在这里粘贴图片或文本" onPaste={paste} />
      <MpSpace wrap>
        <MpButton onClick={addExample}>加入本地示例图片</MpButton>
        <MpButton onClick={reset}>清空列表</MpButton>
      </MpSpace>
      <p role="status">
        已接收 {files.length} 个文件。{message}
      </p>
      <ul>
        {files.map((file) => (
          <li key={file.uid}>{file.name}</li>
        ))}
      </ul>
    </MpSpace>
  )
}
