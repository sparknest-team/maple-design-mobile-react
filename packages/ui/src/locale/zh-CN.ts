import type { Message } from './types'
import { actionSheetDefaults } from './defaults/action-sheet'
import { breadcrumbDefaults } from './defaults/breadcrumb'
import { carouselDefaults } from './defaults/carousel'
import { commonDefaults } from './defaults/common'
import { dateDefaults } from './defaults/date'
import { dialogDefaults } from './defaults/dialog'
import { emptyDefaults } from './defaults/empty'
import { fieldDefaults } from './defaults/field'
import { imageDefaults } from './defaults/image'
import { loadingDefaults } from './defaults/loading'
import { mapDefaults } from './defaults/map'
import { miscDefaults } from './defaults/misc'
import { paginationDefaults } from './defaults/pagination'
import { peopleSelectDefaults } from './defaults/people-select'
import { searchDefaults } from './defaults/search'
import { tableDefaults } from './defaults/table'
import { tabsDefaults } from './defaults/tabs'
import { temporalDefaults } from './defaults/temporal'
import { uploadDefaults } from './defaults/upload'

const zhCN = {
  ...commonDefaults,
  ...emptyDefaults,
  ...loadingDefaults,
  ...dialogDefaults,
  ...actionSheetDefaults,
  ...fieldDefaults,
  ...temporalDefaults,
  ...dateDefaults,
  ...uploadDefaults,
  ...searchDefaults,
  ...tableDefaults,
  ...imageDefaults,
  ...paginationDefaults,
  ...peopleSelectDefaults,
  ...mapDefaults,
  ...carouselDefaults,
  ...tabsDefaults,
  ...breadcrumbDefaults,
  ...miscDefaults,
} satisfies Message

export { zhCN }
export default zhCN
