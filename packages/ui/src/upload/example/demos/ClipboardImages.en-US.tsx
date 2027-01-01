import { useState, type ClipboardEvent } from 'react'
import { useUploader, type UploadFileItem } from '@maple-design/ui-react/upload'

const rejectionMessages: Record<string, string> = {
  'max-files': 'Up to 3 images',
  'max-file-size': 'Each image must be at most 1 MiB',
  accept: 'Images only',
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
      setMessage(
        rejected.map((item) => rejectionMessages[item.reason] ?? 'Unable to read the file; choose again').join(', '),
      )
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
      <p>
        Paste clipboard images into the field. Up to 3 images, each at most 1 MiB. Files stay local; ordinary text input
        is unchanged.
      </p>
      <MpTextarea placeholder="Paste images or text here" onPaste={paste} />
      <MpSpace wrap>
        <MpButton onClick={addExample}>Add a sample image</MpButton>
        <MpButton onClick={reset}>Clear files</MpButton>
      </MpSpace>
      <p role="status">
        Accepted {files.length} files.{message ? ` ${message}` : ''}
      </p>
      <ul>
        {files.map((file) => (
          <li key={file.uid}>{file.name}</li>
        ))}
      </ul>
    </MpSpace>
  )
}
