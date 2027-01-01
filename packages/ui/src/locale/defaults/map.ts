import type { Message } from '../types'

export const mapDefaults = {
  'common.placeholderSelect': '请选择',
  pickerCancelButtonText: '取消',
  pickerConfirmButtonText: '确认',
  'map.initError': '地图初始化失败',
  'map.retry': '重试',
  'map.searchPlaceholder': '搜索地点或输入 经度,纬度',
  'map.title': '地址选择',
  'map.noData': '暂无匹配地点',
  'map.dragAndSelectTips': '拖动地图或搜索地址，选择定位点位置',
  'map.locateMe': '定位到当前位置',
  'map.locateFailed': '定位失败，请检查定位权限',
  'map.editAddress': '编辑地址',
  'map.noSdkTips': '当前处于本地选点模式，配置地图 SDK 密钥后可加载在线底图',
} satisfies Partial<Message>
