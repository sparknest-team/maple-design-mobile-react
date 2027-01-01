import type { Message } from '../types'

export const uploadDefaults = {
  'upload.replace': '替换',
  'upload.duration': '视频时长',
  'upload.buttonText': '上传',
  'upload.drag': '将文件拖拽到此处',
  'upload.preview': '预览',
  'upload.download': '下载',
  'upload.cancel': '取消',
  'upload.retry': '重试',
  'upload.delete': '删除',
  'upload.close': '关闭',
} satisfies Partial<Message>
