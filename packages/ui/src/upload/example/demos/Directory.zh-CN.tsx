import { useState } from 'react'
import type { UploadFileItem } from '@maple-design/ui-react/upload'

export default function Directory() {
  const [files, setFiles] = useState<UploadFileItem[]>([])

  return (
    <MpSpace direction="column">
      <p>
        选择目录后查看文件列表；本例只读取本地文件，不发送请求。目录选择取决于浏览器与系统文件选择器，移动设备可使用普通多选入口。
      </p>
      <p>目录选择</p>
      <MpUpload value={files} onValueChange={setFiles} directory multiple />
      <p>普通文件多选</p>
      <MpUpload multiple />
    </MpSpace>
  )
}
