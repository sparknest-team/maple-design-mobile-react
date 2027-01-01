import type { Message } from '../types'

export const imageDefaults = {
  'imagePreview.prev': '上一张图片',
  'imagePreview.next': '下一张图片',
  'imagePreview.fullScreen': '全屏',
  'imagePreview.rotateLeft': '向左旋转',
  'imagePreview.rotateRight': '向右旋转',
  'imagePreview.originalSize': '原始尺寸',
  'imagePreview.zoomOut': '缩小',
  'imagePreview.zoomIn': '放大',
  'imagePreview.download': '下载图片',
  'imagePreview.close': '关闭图片预览',
  'image.preview': '预览图片',
} satisfies Partial<Message>
