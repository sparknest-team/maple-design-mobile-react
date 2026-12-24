import { useEffect, useRef, useState } from 'react'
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

export default function ConfirmRemove() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const resolveRemovalRef = useRef<((allow: boolean) => void) | undefined>(undefined)

  function beforeRemove(file: UploadFileItem) {
    setName(file.name || '')
    setOpen(true)
    return new Promise<boolean>((resolve) => {
      resolveRemovalRef.current = resolve
    })
  }

  function finish(allow: boolean) {
    const resolve = resolveRemovalRef.current
    resolveRemovalRef.current = undefined
    setOpen(false)
    resolve?.(allow)
  }

  useEffect(() => {
    return () => {
      const resolve = resolveRemovalRef.current
      resolveRemovalRef.current = undefined
      resolve?.(false)
    }
  }, [])

  return (
    <>
      <MpUpload
        value={files}
        onValueChange={setFiles}
        listType="picture"
        accept="image/*"
        multiple
        beforeRemove={beforeRemove}
      />
      <MpDialog
        open={open}
        onOpenChange={(next) => {
          if (!next) finish(false)
        }}
        title="Confirm removal"
        onConfirm={() => finish(true)}
        onCancel={() => finish(false)}
        onClosed={() => finish(false)}
      >
        <p>Remove file {name}?</p>
      </MpDialog>
    </>
  )
}
