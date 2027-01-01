import { useEffect, useRef, useState } from 'react'
import type { UploadFileItem, UploadInstance } from '@maple-design/ui-react/upload'

export default function Manual() {
  const [files, setFiles] = useState<UploadFileItem[]>([])
  const [failOnce, setFailOnce] = useState(false)
  const uploaderRef = useRef<UploadInstance>(null)
  const timersRef = useRef(new Set<ReturnType<typeof setInterval>>())
  const attemptsRef = useRef(new Map<string, number>())
  const sequenceRef = useRef(0)

  const pending = files.some((file) => ['ready', 'error', 'canceled'].includes(file.status))

  function addSample() {
    const id = ++sequenceRef.current
    const file = new File(['Local upload example.'], `example-${id}.txt`, { type: 'text/plain' })
    setFiles((prev) => [
      ...prev,
      { uid: `sample-${id}`, name: file.name, size: file.size, type: file.type, file, status: 'ready', percent: 0 },
    ])
  }

  useEffect(() => {
    const timers = timersRef.current
    const uploader = uploaderRef.current
    return () => {
      uploader?.abort()
      timers.forEach((timer) => clearInterval(timer))
      timers.clear()
    }
  }, [])

  return (
    <MpSpace direction="column">
      <MpCheckbox checked={failOnce} onChange={(next) => setFailOnce(next === true)}>
        Fail the first attempt
      </MpCheckbox>
      <MpUpload
        ref={uploaderRef}
        value={files}
        onChange={(next) => setFiles(next ?? [])}
        multiple
        autoUpload={false}
        request={(file, { signal, onProgress }) =>
          new Promise((resolve, reject) => {
            const attempt = (attemptsRef.current.get(file.uid) ?? 0) + 1
            attemptsRef.current.set(file.uid, attempt)
            const shouldFail = failOnce && attempt === 1
            let percent = 0
            const stop = () => {
              clearInterval(timer)
              timersRef.current.delete(timer)
            }
            const timer = setInterval(() => {
              percent += 10
              onProgress(percent)
              if (percent >= 100) {
                stop()
                if (shouldFail) {
                  reject(new Error('Simulated upload failure; retry to continue'))
                } else {
                  resolve({ ok: true })
                }
              }
            }, 150)
            timersRef.current.add(timer)
            signal.addEventListener(
              'abort',
              () => {
                stop()
                reject(new DOMException('Upload aborted', 'AbortError'))
              },
              { once: true },
            )
          })
        }
      />
      <MpSpace wrap>
        <MpButton onClick={addSample}>Add a sample</MpButton>
        <MpButton disabled={!pending} onClick={() => void uploaderRef.current?.submit()}>
          Start upload
        </MpButton>
      </MpSpace>
      <p role="status">
        Completed: {files.filter((file) => file.status === 'success').length} / {files.length}
      </p>
    </MpSpace>
  )
}
