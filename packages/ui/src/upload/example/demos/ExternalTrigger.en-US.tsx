import { useRef, useState } from 'react'
import type { UploadFileItem, UploadInstance } from '@maple-design/ui-react/upload'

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

export default function ExternalTrigger() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const uploaderRef = useRef<UploadInstance>(null)
  const [position, setPosition] = useState('before')

  return (
    <MpSpace direction="column">
      <MpForm>
        <MpFormItem label="Button position">
          <MpRadioGroup
            value={position}
            aria-label="Button position"
            onValueChange={(next) => setPosition(String(next ?? 'before'))}
          >
            <MpRadio value="before">Before the list</MpRadio>
            <MpRadio value="after">After the list</MpRadio>
          </MpRadioGroup>
        </MpFormItem>
      </MpForm>
      {position === 'before' && <MpButton onClick={() => void uploaderRef.current?.chooseFile()}>Choose files</MpButton>}
      <MpUpload
        ref={uploaderRef}
        key="files"
        value={files}
        onValueChange={setFiles}
        listType="picture"
        multiple
        showUploadButton={false}
      />
      {position === 'after' && <MpButton onClick={() => void uploaderRef.current?.chooseFile()}>Choose files</MpButton>}
    </MpSpace>
  )
}
