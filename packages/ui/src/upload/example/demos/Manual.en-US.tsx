import { useEffect, useRef, useState } from 'react'
import type {
  UploadCustomRequest,
  UploadFileItem,
  UploadInstance,
  UploadProgressEvent,
} from '@maple-design/ui-react/upload'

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

  const request: UploadCustomRequest = ({ file, onProgress, onSuccess, onError }) => {
    const attempt = (attemptsRef.current.get(file.uid) ?? 0) + 1
    attemptsRef.current.set(file.uid, attempt)
    const reject = failOnce && attempt === 1
    let percent = 0
    const stop = () => {
      clearInterval(timer)
      timersRef.current.delete(timer)
    }
    const timer = setInterval(() => {
      percent += 10
      onProgress(Object.assign(new ProgressEvent('progress'), { percent }) as UploadProgressEvent)
      if (percent >= 100) {
        stop()
        if (reject) {
          onError(new Error('Simulated upload failure; retry to continue'))
        } else {
          onSuccess({ ok: true })
        }
      }
    }, 150)
    timersRef.current.add(timer)
    return { abort: stop }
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
      <MpCheckbox checked={failOnce} onValueChange={(next) => setFailOnce(next === true)}>
        Fail the first attempt
      </MpCheckbox>
      <MpUpload
        ref={uploaderRef}
        value={files}
        onValueChange={setFiles}
        multiple
        autoUpload={false}
        customRequest={request}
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
