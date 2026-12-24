import { useRef, useState } from 'react'
import type { UploadFileItem } from '@maple-design/ui-react/upload'

export default function ExternalQueue() {
  const [files, setFiles] = useState<UploadFileItem[]>([])
  const sequenceRef = useRef(0)

  const hasUploading = files.some((file) => file.status === 'uploading')
  const hasRetryable = files.some((file) => ['error', 'canceled'].includes(file.status))

  function handleRead(file: UploadFileItem) {
    setFiles((prev) =>
      prev.map((item) => (item.uid === file.uid ? { ...item, status: 'uploading', percent: 40 } : item)),
    )
  }

  function addExample() {
    const id = ++sequenceRef.current
    const file = new File(['Local external upload demo.'], `external-${id}.txt`, { type: 'text/plain' })
    const item: UploadFileItem = {
      uid: `external-${id}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      status: 'uploading',
      percent: 40,
    }
    setFiles((prev) => [...prev, item])
  }

  function complete() {
    setFiles((prev) =>
      prev.map((file) => (file.status === 'uploading' ? { ...file, status: 'success', percent: 100 } : file)),
    )
  }

  function retry() {
    setFiles((prev) =>
      prev.map((file) =>
        ['error', 'canceled'].includes(file.status) ? { ...file, status: 'uploading', percent: 40 } : file,
      ),
    )
  }

  return (
    <div>
      <p>业务端托管进度和结果；可加入本地示例项，无需选择文件，也不发送请求。</p>
      <MpSpace wrap>
        <MpButton onClick={addExample}>加入外部上传项</MpButton>
        <MpButton disabled={!hasUploading} onClick={complete}>
          模拟外部完成
        </MpButton>
        <MpButton disabled={!hasRetryable} onClick={retry}>
          模拟外部重试
        </MpButton>
      </MpSpace>
      <MpUpload
        value={files}
        onValueChange={setFiles}
        editMode="direct"
        showRetryButton={false}
        onRead={handleRead}
      />
      <p>队列状态：{files.map((file) => `${file.name}: ${file.status} (${file.percent}%)`).join('；') || '空'}</p>
    </div>
  )
}
