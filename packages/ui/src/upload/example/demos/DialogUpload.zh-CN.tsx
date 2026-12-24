import { useState } from 'react'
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

export default function DialogUpload() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles)
  const [open, setOpen] = useState(false)

  return (
    <MpSpace direction="column">
      <MpButton onClick={() => setOpen(true)}>打开上传弹窗</MpButton>
      <p>已选图片：{files.length}。关闭后保留已选文件，再次打开可继续添加和预览。</p>
      <MpDialog
        open={open}
        onOpenChange={setOpen}
        title="上传图片"
        width="min(640px, calc(100vw - 32px))"
        cancelButton={false}
        confirmButtonText="完成"
      >
        <MpUpload
          value={files}
          onValueChange={setFiles}
          listType="picture"
          accept="image/*"
          multiple
          draggable
          renderTrigger={({ dragOver }) => (
            <div
              className="upload-dropzone"
              style={{
                display: 'grid',
                justifyItems: 'center',
                gap: 12,
                padding: '32px 0',
                textAlign: 'center',
                overflowWrap: 'anywhere',
              }}
            >
              <MIconUpload
                className="upload-dropzone__icon"
                aria-hidden="true"
                style={{ fontSize: 40, color: 'var(--mp-sys-color-content-secondary)' }}
              />
              <strong style={{ color: 'var(--mp-sys-color-content-secondary)' }}>
                {dragOver ? '松开以添加图片' : '点击或者拖动图片到该区域来添加'}
              </strong>
              <p style={{ margin: 0, color: 'var(--mp-sys-color-content-secondary)' }}>
                仅在本地读取，点击缩略图可预览。请勿添加敏感文件。
              </p>
            </div>
          )}
        />
      </MpDialog>
    </MpSpace>
  )
}
