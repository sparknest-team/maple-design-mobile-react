import ZhElevation from '../src/style/example/basic.zh-CN'
import EnElevation from '../src/style/example/basic.en-US'
import zhElevation from '../src/style/example/basic.zh-CN.tsx?raw'
import enElevation from '../src/style/example/basic.en-US.tsx?raw'
import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import ZhDemo from './LayoutDemo.zh-CN'
import EnDemo from './LayoutDemo.en-US'
import zh from './LayoutDemo.zh-CN.tsx?raw'
import en from './LayoutDemo.en-US.tsx?raw'

import ZhNoticeBar from '../src/notice-bar/example/demos/NoticeBarDemo.zh-CN'
import ZhLoadingBar from '../src/loading-bar/example/demos/LoadingBarDemo.zh-CN'
import ZhPagination from '../src/pagination/example/demos/PaginationDemo.zh-CN'
import ZhSteps from '../src/steps/example/demos/StepsDemo.zh-CN'
import ZhWatermark from '../src/watermark/example/demos/WatermarkDemo.zh-CN'
import ZhTextarea from '../src/textarea/example/demos/TextareaDemo.zh-CN'
import ZhParcelNumbers from '../src/textarea/example/demos/ParcelNumbersDemo.zh-CN'
import ZhBadge from '../src/badge/example/demos/BadgeDemo.zh-CN'
import ZhDivider from '../src/divider/example/demos/DividerDemo.zh-CN'
import ZhSpace from '../src/space/example/demos/SpaceDemo.zh-CN'
import ZhRowCol from '../src/row/example/demos/RowColDemo.zh-CN'
import ZhPaper from '../src/paper/example/demos/PaperDemo.zh-CN'
import ZhTag from '../src/tag/example/demos/TagDemo.zh-CN'
import ZhSafeArea from '../src/safe-area/example/demos/SafeAreaDemo.zh-CN'
import ZhSkeleton from '../src/skeleton/example/demos/SkeletonDemo.zh-CN'
import ZhHandoverNotes from '../src/textarea/example/demos/HandoverNotesDemo.zh-CN'
import ZhNumberKeyboard from '../src/number-keyboard/example/demos/NumberKeyboardDemo.zh-CN'
import ZhTabBar from '../src/tab-bar/example/demos/TabBarDemo.zh-CN'
import ZhPullRefresh from '../src/pull-refresh/example/demos/PullRefreshDemo.zh-CN'
import ZhSignature from '../src/signature/example/demos/SignatureDemo.zh-CN'
import ZhLazy from '../src/lazy/example/demos/LazyDemo.zh-CN'
import ZhFab from '../src/fab/example/demos/FabDemo.zh-CN'
import ZhUpload from '../src/upload/example/demos/UploadDemo.zh-CN'
import ZhUploadEditor from '../src/upload/example/demos/UploadEditorDemo.zh-CN'
import ZhCascader from '../src/cascader/example/demos/CascaderDemo.zh-CN'
import ZhCarousel from '../src/carousel/example/demos/CarouselDemo.zh-CN'
import ZhIndexBar from '../src/index-bar/example/demos/IndexBarDemo.zh-CN'
import ZhMessage from '../src/message/example/demos/MessageDemo.zh-CN'
import ZhTeamDirectory from '../src/people-select/example/demos/TeamDirectoryDemo.zh-CN'
import ZhPeopleSelect from '../src/people-select/example/demos/PeopleSelectDemo.zh-CN'
import ZhSelect from '../src/select/example/demos/SelectDemo.zh-CN'
import ZhSearchField from '../src/search/example/demos/SearchFieldDemo.zh-CN'
import ZhSearch from '../src/search/example/demos/SearchDemo.zh-CN'
import ZhAutoComplete from '../src/auto-complete/example/demos/AutoCompleteDemo.zh-CN'
import ZhNavMenu from '../src/nav-menu/example/demos/NavMenuDemo.zh-CN'
import ZhTime from '../src/time/example/demos/TimeDemo.zh-CN'
import ZhTimePanel from '../src/time/example/demos/TimePanelDemo.zh-CN'
import ZhTimeRange from '../src/time-range/example/demos/TimeRangeDemo.zh-CN'
import ZhTimeRangeSeconds from '../src/time-range/example/demos/TimeRangeSeconds.zh-CN'
import EnNavMenu from '../src/nav-menu/example/demos/NavMenuDemo.en-US'
import EnTime from '../src/time/example/demos/TimeDemo.en-US'
import EnTimePanel from '../src/time/example/demos/TimePanelDemo.en-US'
import EnTimeRange from '../src/time-range/example/demos/TimeRangeDemo.en-US'
import EnTimeRangeSeconds from '../src/time-range/example/demos/TimeRangeSeconds.en-US'
import zhNavMenu from '../src/nav-menu/example/demos/NavMenuDemo.zh-CN.tsx?raw'
import zhTime from '../src/time/example/demos/TimeDemo.zh-CN.tsx?raw'
import zhTimePanel from '../src/time/example/demos/TimePanelDemo.zh-CN.tsx?raw'
import zhTimeRange from '../src/time-range/example/demos/TimeRangeDemo.zh-CN.tsx?raw'
import zhTimeRangeSeconds from '../src/time-range/example/demos/TimeRangeSeconds.zh-CN.tsx?raw'
import enNavMenu from '../src/nav-menu/example/demos/NavMenuDemo.en-US.tsx?raw'
import enTime from '../src/time/example/demos/TimeDemo.en-US.tsx?raw'
import enTimePanel from '../src/time/example/demos/TimePanelDemo.en-US.tsx?raw'
import enTimeRange from '../src/time-range/example/demos/TimeRangeDemo.en-US.tsx?raw'
import enTimeRangeSeconds from '../src/time-range/example/demos/TimeRangeSeconds.en-US.tsx?raw'
import ZhMention from '../src/mention/example/demos/MentionDemo.zh-CN'
import ZhDialog from '../src/dialog/example/demos/DialogDemo.zh-CN'
import ZhCarouselGallery from '../src/carousel/example/demos/CarouselGalleryDemo.zh-CN'
import ZhDeliveryRegion from '../src/picker/example/demos/DeliveryRegionDemo.zh-CN'
import zhDeliveryRegion from '../src/picker/example/demos/DeliveryRegionDemo.zh-CN.tsx?raw'
import ZhPicker from '../src/picker/example/demos/PickerDemo.zh-CN'
import ZhFloatingPanel from '../src/floating-panel/example/demos/FloatingPanelDemo.zh-CN'
import ZhDrag from '../src/drag/example/demos/DragDemo.zh-CN'
import ZhSwipeCell from '../src/swipe-cell/example/demos/SwipeCellDemo.zh-CN'
import ZhFieldDecorator from '../src/field-decorator/example/demos/FieldDecoratorDemo.zh-CN'
import ZhDatePicker from '../src/date/example/demos/DatePickerDemo.zh-CN'
import ZhCode from '../src/code/example/demos/CodeDemo.zh-CN'
import ZhTabs from '../src/tabs/example/demos/TabsDemo.zh-CN'
import ZhTableSelection from '../src/table/example/demos/TableSelectionDemo.zh-CN'
import ZhTableExpansion from '../src/table/example/demos/TableExpansionDemo.zh-CN'
import ZhTableVirtual from '../src/table/example/demos/TableVirtualDemo.zh-CN'
import ZhTableSpan from '../src/table/example/demos/TableSpanDemo.zh-CN'
import EnTableSpan from '../src/table/example/demos/TableSpanDemo.en-US'
import zhTableSpan from '../src/table/example/demos/TableSpanDemo.zh-CN.tsx?raw'
import enTableSpan from '../src/table/example/demos/TableSpanDemo.en-US.tsx?raw'
import ZhTable from '../src/table/example/demos/TableDemo.zh-CN'
import ZhList from '../src/list/example/demos/virtual-navigation.zh-CN'
import ZhInputTag from '../src/input-tag/example/demos/InputTagDemo.zh-CN'
import ZhSlider from '../src/slider/example/demos/SliderDemo.zh-CN'
import ZhSliderVertical from '../src/slider/example/demos/SliderVerticalDemo.zh-CN'
import ZhSliderGesture from '../src/slider/example/demos/SliderGestureDemo.zh-CN'
import ZhInputNumber from '../src/input-number/example/demos/InputNumberDemo.zh-CN'
import ZhVerificationCode from '../src/verification-code/example/demos/VerificationCodeDemo.zh-CN'
import EnNoticeBar from '../src/notice-bar/example/demos/NoticeBarDemo.en-US'
import EnLoadingBar from '../src/loading-bar/example/demos/LoadingBarDemo.en-US'
import EnPagination from '../src/pagination/example/demos/PaginationDemo.en-US'
import EnSteps from '../src/steps/example/demos/StepsDemo.en-US'
import EnWatermark from '../src/watermark/example/demos/WatermarkDemo.en-US'
import EnTextarea from '../src/textarea/example/demos/TextareaDemo.en-US'
import EnParcelNumbers from '../src/textarea/example/demos/ParcelNumbersDemo.en-US'
import EnBadge from '../src/badge/example/demos/BadgeDemo.en-US'
import EnDivider from '../src/divider/example/demos/DividerDemo.en-US'
import EnSpace from '../src/space/example/demos/SpaceDemo.en-US'
import EnRowCol from '../src/row/example/demos/RowColDemo.en-US'
import EnPaper from '../src/paper/example/demos/PaperDemo.en-US'
import EnTag from '../src/tag/example/demos/TagDemo.en-US'
import EnSafeArea from '../src/safe-area/example/demos/SafeAreaDemo.en-US'
import EnSkeleton from '../src/skeleton/example/demos/SkeletonDemo.en-US'
import EnHandoverNotes from '../src/textarea/example/demos/HandoverNotesDemo.en-US'
import EnNumberKeyboard from '../src/number-keyboard/example/demos/NumberKeyboardDemo.en-US'
import EnTabBar from '../src/tab-bar/example/demos/TabBarDemo.en-US'
import EnPullRefresh from '../src/pull-refresh/example/demos/PullRefreshDemo.en-US'
import EnSignature from '../src/signature/example/demos/SignatureDemo.en-US'
import EnLazy from '../src/lazy/example/demos/LazyDemo.en-US'
import EnFab from '../src/fab/example/demos/FabDemo.en-US'
import EnUpload from '../src/upload/example/demos/UploadDemo.en-US'
import EnUploadEditor from '../src/upload/example/demos/UploadEditorDemo.en-US'
import EnCascader from '../src/cascader/example/demos/CascaderDemo.en-US'
import EnCarousel from '../src/carousel/example/demos/CarouselDemo.en-US'
import EnIndexBar from '../src/index-bar/example/demos/IndexBarDemo.en-US'
import EnMessage from '../src/message/example/demos/MessageDemo.en-US'
import EnTeamDirectory from '../src/people-select/example/demos/TeamDirectoryDemo.en-US'
import EnPeopleSelect from '../src/people-select/example/demos/PeopleSelectDemo.en-US'
import EnSelect from '../src/select/example/demos/SelectDemo.en-US'
import EnSearchField from '../src/search/example/demos/SearchFieldDemo.en-US'
import EnSearch from '../src/search/example/demos/SearchDemo.en-US'
import EnAutoComplete from '../src/auto-complete/example/demos/AutoCompleteDemo.en-US'
import EnMention from '../src/mention/example/demos/MentionDemo.en-US'
import EnDialog from '../src/dialog/example/demos/DialogDemo.en-US'
import EnCarouselGallery from '../src/carousel/example/demos/CarouselGalleryDemo.en-US'
import EnDeliveryRegion from '../src/picker/example/demos/DeliveryRegionDemo.en-US'
import enDeliveryRegion from '../src/picker/example/demos/DeliveryRegionDemo.en-US.tsx?raw'
import EnPicker from '../src/picker/example/demos/PickerDemo.en-US'
import EnFloatingPanel from '../src/floating-panel/example/demos/FloatingPanelDemo.en-US'
import EnDrag from '../src/drag/example/demos/DragDemo.en-US'
import EnSwipeCell from '../src/swipe-cell/example/demos/SwipeCellDemo.en-US'
import EnFieldDecorator from '../src/field-decorator/example/demos/FieldDecoratorDemo.en-US'
import EnDatePicker from '../src/date/example/demos/DatePickerDemo.en-US'
import EnCode from '../src/code/example/demos/CodeDemo.en-US'
import EnTabs from '../src/tabs/example/demos/TabsDemo.en-US'
import EnTableSelection from '../src/table/example/demos/TableSelectionDemo.en-US'
import EnTableExpansion from '../src/table/example/demos/TableExpansionDemo.en-US'
import EnTableVirtual from '../src/table/example/demos/TableVirtualDemo.en-US'
import EnTable from '../src/table/example/demos/TableDemo.en-US'
import EnList from '../src/list/example/demos/virtual-navigation.en-US'
import EnInputTag from '../src/input-tag/example/demos/InputTagDemo.en-US'
import EnSlider from '../src/slider/example/demos/SliderDemo.en-US'
import EnSliderVertical from '../src/slider/example/demos/SliderVerticalDemo.en-US'
import EnSliderGesture from '../src/slider/example/demos/SliderGestureDemo.en-US'
import EnInputNumber from '../src/input-number/example/demos/InputNumberDemo.en-US'
import EnVerificationCode from '../src/verification-code/example/demos/VerificationCodeDemo.en-US'
import zhNoticeBar from '../src/notice-bar/example/demos/NoticeBarDemo.zh-CN.tsx?raw'
import zhLoadingBar from '../src/loading-bar/example/demos/LoadingBarDemo.zh-CN.tsx?raw'
import zhPagination from '../src/pagination/example/demos/PaginationDemo.zh-CN.tsx?raw'
import zhSteps from '../src/steps/example/demos/StepsDemo.zh-CN.tsx?raw'
import zhWatermark from '../src/watermark/example/demos/WatermarkDemo.zh-CN.tsx?raw'
import zhTextarea from '../src/textarea/example/demos/TextareaDemo.zh-CN.tsx?raw'
import zhParcelNumbers from '../src/textarea/example/demos/ParcelNumbersDemo.zh-CN.tsx?raw'
import zhBadge from '../src/badge/example/demos/BadgeDemo.zh-CN.tsx?raw'
import zhDivider from '../src/divider/example/demos/DividerDemo.zh-CN.tsx?raw'
import zhSpace from '../src/space/example/demos/SpaceDemo.zh-CN.tsx?raw'
import zhRowCol from '../src/row/example/demos/RowColDemo.zh-CN.tsx?raw'
import zhPaper from '../src/paper/example/demos/PaperDemo.zh-CN.tsx?raw'
import zhTag from '../src/tag/example/demos/TagDemo.zh-CN.tsx?raw'
import zhSafeArea from '../src/safe-area/example/demos/SafeAreaDemo.zh-CN.tsx?raw'
import zhSkeleton from '../src/skeleton/example/demos/SkeletonDemo.zh-CN.tsx?raw'
import zhHandoverNotes from '../src/textarea/example/demos/HandoverNotesDemo.zh-CN.tsx?raw'
import zhNumberKeyboard from '../src/number-keyboard/example/demos/NumberKeyboardDemo.zh-CN.tsx?raw'
import zhTabBar from '../src/tab-bar/example/demos/TabBarDemo.zh-CN.tsx?raw'
import zhPullRefresh from '../src/pull-refresh/example/demos/PullRefreshDemo.zh-CN.tsx?raw'
import zhSignature from '../src/signature/example/demos/SignatureDemo.zh-CN.tsx?raw'
import zhLazy from '../src/lazy/example/demos/LazyDemo.zh-CN.tsx?raw'
import zhFab from '../src/fab/example/demos/FabDemo.zh-CN.tsx?raw'
import zhUpload from '../src/upload/example/demos/UploadDemo.zh-CN.tsx?raw'
import zhUploadEditor from '../src/upload/example/demos/UploadEditorDemo.zh-CN.tsx?raw'
import zhCascader from '../src/cascader/example/demos/CascaderDemo.zh-CN.tsx?raw'
import zhCarousel from '../src/carousel/example/demos/CarouselDemo.zh-CN.tsx?raw'
import zhIndexBar from '../src/index-bar/example/demos/IndexBarDemo.zh-CN.tsx?raw'
import zhMessage from '../src/message/example/demos/MessageDemo.zh-CN.tsx?raw'
import zhTeamDirectory from '../src/people-select/example/demos/TeamDirectoryDemo.zh-CN.tsx?raw'
import zhPeopleSelect from '../src/people-select/example/demos/PeopleSelectDemo.zh-CN.tsx?raw'
import zhSelect from '../src/select/example/demos/SelectDemo.zh-CN.tsx?raw'
import zhSearchField from '../src/search/example/demos/SearchFieldDemo.zh-CN.tsx?raw'
import zhSearch from '../src/search/example/demos/SearchDemo.zh-CN.tsx?raw'
import zhAutoComplete from '../src/auto-complete/example/demos/AutoCompleteDemo.zh-CN.tsx?raw'
import zhMention from '../src/mention/example/demos/MentionDemo.zh-CN.tsx?raw'
import zhDialog from '../src/dialog/example/demos/DialogDemo.zh-CN.tsx?raw'
import zhCarouselGallery from '../src/carousel/example/demos/CarouselGalleryDemo.zh-CN.tsx?raw'
import zhPicker from '../src/picker/example/demos/PickerDemo.zh-CN.tsx?raw'
import zhFloatingPanel from '../src/floating-panel/example/demos/FloatingPanelDemo.zh-CN.tsx?raw'
import zhDrag from '../src/drag/example/demos/DragDemo.zh-CN.tsx?raw'
import zhSwipeCell from '../src/swipe-cell/example/demos/SwipeCellDemo.zh-CN.tsx?raw'
import zhFieldDecorator from '../src/field-decorator/example/demos/FieldDecoratorDemo.zh-CN.tsx?raw'
import zhDatePicker from '../src/date/example/demos/DatePickerDemo.zh-CN.tsx?raw'
import zhCode from '../src/code/example/demos/CodeDemo.zh-CN.tsx?raw'
import zhTabs from '../src/tabs/example/demos/TabsDemo.zh-CN.tsx?raw'
import zhTableSelection from '../src/table/example/demos/TableSelectionDemo.zh-CN.tsx?raw'
import zhTableExpansion from '../src/table/example/demos/TableExpansionDemo.zh-CN.tsx?raw'
import zhTableVirtual from '../src/table/example/demos/TableVirtualDemo.zh-CN.tsx?raw'
import zhTable from '../src/table/example/demos/TableDemo.zh-CN.tsx?raw'
import zhList from '../src/list/example/demos/virtual-navigation.zh-CN.tsx?raw'
import zhInputTag from '../src/input-tag/example/demos/InputTagDemo.zh-CN.tsx?raw'
import zhSlider from '../src/slider/example/demos/SliderDemo.zh-CN.tsx?raw'
import zhSliderVertical from '../src/slider/example/demos/SliderVerticalDemo.zh-CN.tsx?raw'
import zhSliderGesture from '../src/slider/example/demos/SliderGestureDemo.zh-CN.tsx?raw'
import zhInputNumber from '../src/input-number/example/demos/InputNumberDemo.zh-CN.tsx?raw'
import zhVerificationCode from '../src/verification-code/example/demos/VerificationCodeDemo.zh-CN.tsx?raw'
import enNoticeBar from '../src/notice-bar/example/demos/NoticeBarDemo.en-US.tsx?raw'
import enLoadingBar from '../src/loading-bar/example/demos/LoadingBarDemo.en-US.tsx?raw'
import enPagination from '../src/pagination/example/demos/PaginationDemo.en-US.tsx?raw'
import enSteps from '../src/steps/example/demos/StepsDemo.en-US.tsx?raw'
import enWatermark from '../src/watermark/example/demos/WatermarkDemo.en-US.tsx?raw'
import enTextarea from '../src/textarea/example/demos/TextareaDemo.en-US.tsx?raw'
import enParcelNumbers from '../src/textarea/example/demos/ParcelNumbersDemo.en-US.tsx?raw'
import enBadge from '../src/badge/example/demos/BadgeDemo.en-US.tsx?raw'
import enDivider from '../src/divider/example/demos/DividerDemo.en-US.tsx?raw'
import enSpace from '../src/space/example/demos/SpaceDemo.en-US.tsx?raw'
import enRowCol from '../src/row/example/demos/RowColDemo.en-US.tsx?raw'
import enPaper from '../src/paper/example/demos/PaperDemo.en-US.tsx?raw'
import enTag from '../src/tag/example/demos/TagDemo.en-US.tsx?raw'
import enSafeArea from '../src/safe-area/example/demos/SafeAreaDemo.en-US.tsx?raw'
import enSkeleton from '../src/skeleton/example/demos/SkeletonDemo.en-US.tsx?raw'
import enHandoverNotes from '../src/textarea/example/demos/HandoverNotesDemo.en-US.tsx?raw'
import enNumberKeyboard from '../src/number-keyboard/example/demos/NumberKeyboardDemo.en-US.tsx?raw'
import enTabBar from '../src/tab-bar/example/demos/TabBarDemo.en-US.tsx?raw'
import enPullRefresh from '../src/pull-refresh/example/demos/PullRefreshDemo.en-US.tsx?raw'
import enSignature from '../src/signature/example/demos/SignatureDemo.en-US.tsx?raw'
import enLazy from '../src/lazy/example/demos/LazyDemo.en-US.tsx?raw'
import enFab from '../src/fab/example/demos/FabDemo.en-US.tsx?raw'
import enUpload from '../src/upload/example/demos/UploadDemo.en-US.tsx?raw'
import enUploadEditor from '../src/upload/example/demos/UploadEditorDemo.en-US.tsx?raw'
import enCascader from '../src/cascader/example/demos/CascaderDemo.en-US.tsx?raw'
import enCarousel from '../src/carousel/example/demos/CarouselDemo.en-US.tsx?raw'
import enIndexBar from '../src/index-bar/example/demos/IndexBarDemo.en-US.tsx?raw'
import enMessage from '../src/message/example/demos/MessageDemo.en-US.tsx?raw'
import enTeamDirectory from '../src/people-select/example/demos/TeamDirectoryDemo.en-US.tsx?raw'
import enPeopleSelect from '../src/people-select/example/demos/PeopleSelectDemo.en-US.tsx?raw'
import enSelect from '../src/select/example/demos/SelectDemo.en-US.tsx?raw'
import enSearchField from '../src/search/example/demos/SearchFieldDemo.en-US.tsx?raw'
import enSearch from '../src/search/example/demos/SearchDemo.en-US.tsx?raw'
import enAutoComplete from '../src/auto-complete/example/demos/AutoCompleteDemo.en-US.tsx?raw'
import enMention from '../src/mention/example/demos/MentionDemo.en-US.tsx?raw'
import enDialog from '../src/dialog/example/demos/DialogDemo.en-US.tsx?raw'
import enCarouselGallery from '../src/carousel/example/demos/CarouselGalleryDemo.en-US.tsx?raw'
import enPicker from '../src/picker/example/demos/PickerDemo.en-US.tsx?raw'
import enFloatingPanel from '../src/floating-panel/example/demos/FloatingPanelDemo.en-US.tsx?raw'
import enDrag from '../src/drag/example/demos/DragDemo.en-US.tsx?raw'
import enSwipeCell from '../src/swipe-cell/example/demos/SwipeCellDemo.en-US.tsx?raw'
import enFieldDecorator from '../src/field-decorator/example/demos/FieldDecoratorDemo.en-US.tsx?raw'
import enDatePicker from '../src/date/example/demos/DatePickerDemo.en-US.tsx?raw'
import enCode from '../src/code/example/demos/CodeDemo.en-US.tsx?raw'
import enTabs from '../src/tabs/example/demos/TabsDemo.en-US.tsx?raw'
import enTableSelection from '../src/table/example/demos/TableSelectionDemo.en-US.tsx?raw'
import enTableExpansion from '../src/table/example/demos/TableExpansionDemo.en-US.tsx?raw'
import enTableVirtual from '../src/table/example/demos/TableVirtualDemo.en-US.tsx?raw'
import enTable from '../src/table/example/demos/TableDemo.en-US.tsx?raw'
import enList from '../src/list/example/demos/virtual-navigation.en-US.tsx?raw'
import enInputTag from '../src/input-tag/example/demos/InputTagDemo.en-US.tsx?raw'
import enSlider from '../src/slider/example/demos/SliderDemo.en-US.tsx?raw'
import enSliderVertical from '../src/slider/example/demos/SliderVerticalDemo.en-US.tsx?raw'
import enSliderGesture from '../src/slider/example/demos/SliderGestureDemo.en-US.tsx?raw'
import enInputNumber from '../src/input-number/example/demos/InputNumberDemo.en-US.tsx?raw'
import enVerificationCode from '../src/verification-code/example/demos/VerificationCodeDemo.en-US.tsx?raw'
import EnAlertAppearance from '../src/alert/example/demos/AlertAppearanceDemo.en-US'
import enAlertAppearance from '../src/alert/example/demos/AlertAppearanceDemo.en-US.tsx?raw'
import ZhAlertAppearance from '../src/alert/example/demos/AlertAppearanceDemo.zh-CN'
import zhAlertAppearance from '../src/alert/example/demos/AlertAppearanceDemo.zh-CN.tsx?raw'
import ZhFeedback from './FeedbackDemo.zh-CN'
import EnFeedback from './FeedbackDemo.en-US'
import zhFeedback from './FeedbackDemo.zh-CN.tsx?raw'
import enFeedback from './FeedbackDemo.en-US.tsx?raw'

import ZhEmpty from '../src/empty/example/demos/EmptyDemo.zh-CN'
import EnEmpty from '../src/empty/example/demos/EmptyDemo.en-US'
import zhEmpty from '../src/empty/example/demos/EmptyDemo.zh-CN.tsx?raw'
import enEmpty from '../src/empty/example/demos/EmptyDemo.en-US.tsx?raw'

import ZhLoading from '../src/loading/example/demos/LoadingDemo.zh-CN'
import EnLoading from '../src/loading/example/demos/LoadingDemo.en-US'
import zhLoading from '../src/loading/example/demos/LoadingDemo.zh-CN.tsx?raw'
import enLoading from '../src/loading/example/demos/LoadingDemo.en-US.tsx?raw'

import ZhOverlay from '../src/loading/example/demos/OverlayDemo.zh-CN'
import EnOverlay from '../src/loading/example/demos/OverlayDemo.en-US'
import zhOverlay from '../src/loading/example/demos/OverlayDemo.zh-CN.tsx?raw'
import enOverlay from '../src/loading/example/demos/OverlayDemo.en-US.tsx?raw'

import ZhAvatar from '../src/avatar/example/demos/AvatarDemo.zh-CN'
import EnAvatar from '../src/avatar/example/demos/AvatarDemo.en-US'
import zhAvatar from '../src/avatar/example/demos/AvatarDemo.zh-CN.tsx?raw'
import enAvatar from '../src/avatar/example/demos/AvatarDemo.en-US.tsx?raw'

import ZhProfileFallback from '../src/avatar/example/demos/ProfileImageFallbackDemo.zh-CN'
import EnProfileFallback from '../src/avatar/example/demos/ProfileImageFallbackDemo.en-US'
import zhProfileFallback from '../src/avatar/example/demos/ProfileImageFallbackDemo.zh-CN.tsx?raw'
import enProfileFallback from '../src/avatar/example/demos/ProfileImageFallbackDemo.en-US.tsx?raw'
import ZhReviewers from '../src/avatar/example/demos/ReviewersDemo.zh-CN'
import EnReviewers from '../src/avatar/example/demos/ReviewersDemo.en-US'
import zhReviewers from '../src/avatar/example/demos/ReviewersDemo.zh-CN.tsx?raw'
import enReviewers from '../src/avatar/example/demos/ReviewersDemo.en-US.tsx?raw'

import ZhTooltip from '../src/tooltip/example/demos/TooltipDemo.zh-CN'
import EnTooltip from '../src/tooltip/example/demos/TooltipDemo.en-US'
import zhTooltip from '../src/tooltip/example/demos/TooltipDemo.zh-CN.tsx?raw'
import enTooltip from '../src/tooltip/example/demos/TooltipDemo.en-US.tsx?raw'

import ZhTrigger from '../src/trigger/example/demos/TriggerDemo.zh-CN'
import EnTrigger from '../src/trigger/example/demos/TriggerDemo.en-US'
import zhTrigger from '../src/trigger/example/demos/TriggerDemo.zh-CN.tsx?raw'
import enTrigger from '../src/trigger/example/demos/TriggerDemo.en-US.tsx?raw'

import ZhSwitch from '../src/switch/example/demos/SwitchDemo.zh-CN'
import EnSwitch from '../src/switch/example/demos/SwitchDemo.en-US'
import zhSwitch from '../src/switch/example/demos/SwitchDemo.zh-CN.tsx?raw'
import enSwitch from '../src/switch/example/demos/SwitchDemo.en-US.tsx?raw'

import ZhSwitchEditor from '../src/switch/example/demos/SwitchEditorDemo.zh-CN'
import EnSwitchEditor from '../src/switch/example/demos/SwitchEditorDemo.en-US'
import zhSwitchEditor from '../src/switch/example/demos/SwitchEditorDemo.zh-CN.tsx?raw'
import enSwitchEditor from '../src/switch/example/demos/SwitchEditorDemo.en-US.tsx?raw'

import ZhForm from '../src/form/example/demos/FormDemo.zh-CN'
import EnForm from '../src/form/example/demos/FormDemo.en-US'
import zhForm from '../src/form/example/demos/FormDemo.zh-CN.tsx?raw'
import enForm from '../src/form/example/demos/FormDemo.en-US.tsx?raw'

import ZhFormValidation from '../src/form/example/demos/FormValidationDemo.zh-CN'
import EnFormValidation from '../src/form/example/demos/FormValidationDemo.en-US'
import zhFormValidation from '../src/form/example/demos/FormValidationDemo.zh-CN.tsx?raw'
import enFormValidation from '../src/form/example/demos/FormValidationDemo.en-US.tsx?raw'
import ZhFormField from '../src/form/example/demos/FormFieldDemo.zh-CN'
import EnFormField from '../src/form/example/demos/FormFieldDemo.en-US'
import zhFormField from '../src/form/example/demos/FormFieldDemo.zh-CN.tsx?raw'
import enFormField from '../src/form/example/demos/FormFieldDemo.en-US.tsx?raw'
import ZhDetails from '../src/form-details/example/demos/FormDetailsDemo.zh-CN'
import EnDetails from '../src/form-details/example/demos/FormDetailsDemo.en-US'
import zhDetails from '../src/form-details/example/demos/FormDetailsDemo.zh-CN.tsx?raw'
import enDetails from '../src/form-details/example/demos/FormDetailsDemo.en-US.tsx?raw'

import ZhLink from '../src/link/example/demos/LinkDemo.zh-CN'
import EnLink from '../src/link/example/demos/LinkDemo.en-US'
import zhLink from '../src/link/example/demos/LinkDemo.zh-CN.tsx?raw'
import enLink from '../src/link/example/demos/LinkDemo.en-US.tsx?raw'

import ZhCard from '../src/card/example/demos/CardDemo.zh-CN'
import EnCard from '../src/card/example/demos/CardDemo.en-US'
import zhCard from '../src/card/example/demos/CardDemo.zh-CN.tsx?raw'
import enCard from '../src/card/example/demos/CardDemo.en-US.tsx?raw'
import ZhCountTo from '../src/count-to/example/demos/CountToDemo.zh-CN'
import EnCountTo from '../src/count-to/example/demos/CountToDemo.en-US'
import zhCountTo from '../src/count-to/example/demos/CountToDemo.zh-CN.tsx?raw'
import enCountTo from '../src/count-to/example/demos/CountToDemo.en-US.tsx?raw'
import ZhGrowth from "../src/statistic/example/demos/animation.zh-CN.tsx"
import zhGrowthSource from "../src/statistic/example/demos/animation.zh-CN.tsx?raw"
import EnGrowth from "../src/statistic/example/demos/animation.en-US.tsx"
import enGrowthSource from "../src/statistic/example/demos/animation.en-US.tsx?raw"
import ZhStatistic from '../src/statistic/example/demos/StatisticDemo.zh-CN'
import EnStatistic from '../src/statistic/example/demos/StatisticDemo.en-US'
import zhStatistic from '../src/statistic/example/demos/StatisticDemo.zh-CN.tsx?raw'
import enStatistic from '../src/statistic/example/demos/StatisticDemo.en-US.tsx?raw'
import ZhCountdown from '../src/countdown/example/demos/CountdownDemo.zh-CN'
import EnCountdown from '../src/countdown/example/demos/CountdownDemo.en-US'
import zhCountdown from '../src/countdown/example/demos/CountdownDemo.zh-CN.tsx?raw'
import enCountdown from '../src/countdown/example/demos/CountdownDemo.en-US.tsx?raw'
import ZhBreadcrumb from '../src/breadcrumb/example/demos/BreadcrumbDemo.zh-CN'
import EnBreadcrumb from '../src/breadcrumb/example/demos/BreadcrumbDemo.en-US'
import zhBreadcrumb from '../src/breadcrumb/example/demos/BreadcrumbDemo.zh-CN.tsx?raw'
import enBreadcrumb from '../src/breadcrumb/example/demos/BreadcrumbDemo.en-US.tsx?raw'
import ZhProvider from '../src/locale-provider/example/demos/ProviderDemo.zh-CN'
import zhProvider from '../src/locale-provider/example/demos/ProviderDemo.zh-CN.tsx?raw'
import ZhThemes from '../src/themes/example/ThemesDemo.zh-CN'
import EnProvider from '../src/locale-provider/example/demos/ProviderDemo.en-US'
import enProvider from '../src/locale-provider/example/demos/ProviderDemo.en-US.tsx?raw'
import EnThemes from '../src/themes/example/ThemesDemo.en-US'
import zhThemes from '../src/themes/example/ThemesDemo.zh-CN.tsx?raw'
import enThemes from '../src/themes/example/ThemesDemo.en-US.tsx?raw'
import ZhImageThumbnail from '../src/image/example/demos/ImageThumbnailDemo.zh-CN'
import ZhShareOptions from '../src/action-sheet/example/demos/ShareOptionsDemo.zh-CN'
import ZhDeliverySheet from '../src/popup/example/demos/DeliverySheetDemo.zh-CN'
import ZhAddressCell from '../src/cell/example/demos/AddressCellDemo.zh-CN'
import ZhImageGallery from '../src/image/example/demos/ImageGalleryDemo.zh-CN'
import ZhImagePreview from '../src/image/example/demos/ImagePreviewDemo.zh-CN'
import ZhBackdrop from '../src/overlay/example/demos/BackdropDemo.zh-CN'
import ZhHover from '../src/hover/example/demos/HoverDemo.zh-CN'
import ZhRipple from '../src/ripple/example/demos/RippleDemo.zh-CN'
import ZhContext from '../src/context/example/demos/ContextDemo.zh-CN'
import ZhThemeProvider from '../src/theme-provider/example/demos/ThemeProviderDemo.zh-CN'
import EnImageThumbnail from '../src/image/example/demos/ImageThumbnailDemo.en-US'
import EnShareOptions from '../src/action-sheet/example/demos/ShareOptionsDemo.en-US'
import EnDeliverySheet from '../src/popup/example/demos/DeliverySheetDemo.en-US'
import EnAddressCell from '../src/cell/example/demos/AddressCellDemo.en-US'
import EnImageGallery from '../src/image/example/demos/ImageGalleryDemo.en-US'
import EnImagePreview from '../src/image/example/demos/ImagePreviewDemo.en-US'
import EnBackdrop from '../src/overlay/example/demos/BackdropDemo.en-US'
import EnHover from '../src/hover/example/demos/HoverDemo.en-US'
import EnRipple from '../src/ripple/example/demos/RippleDemo.en-US'
import EnContext from '../src/context/example/demos/ContextDemo.en-US'
import EnThemeProvider from '../src/theme-provider/example/demos/ThemeProviderDemo.en-US'
import zhImageThumbnail from '../src/image/example/demos/ImageThumbnailDemo.zh-CN.tsx?raw'
import zhShareOptions from '../src/action-sheet/example/demos/ShareOptionsDemo.zh-CN.tsx?raw'
import zhDeliverySheet from '../src/popup/example/demos/DeliverySheetDemo.zh-CN.tsx?raw'
import zhAddressCell from '../src/cell/example/demos/AddressCellDemo.zh-CN.tsx?raw'
import zhImageGallery from '../src/image/example/demos/ImageGalleryDemo.zh-CN.tsx?raw'
import zhImagePreview from '../src/image/example/demos/ImagePreviewDemo.zh-CN.tsx?raw'
import zhBackdrop from '../src/overlay/example/demos/BackdropDemo.zh-CN.tsx?raw'
import zhHover from '../src/hover/example/demos/HoverDemo.zh-CN.tsx?raw'
import zhRipple from '../src/ripple/example/demos/RippleDemo.zh-CN.tsx?raw'
import zhContext from '../src/context/example/demos/ContextDemo.zh-CN.tsx?raw'
import zhThemeProvider from '../src/theme-provider/example/demos/ThemeProviderDemo.zh-CN.tsx?raw'
import enImageThumbnail from '../src/image/example/demos/ImageThumbnailDemo.en-US.tsx?raw'
import enShareOptions from '../src/action-sheet/example/demos/ShareOptionsDemo.en-US.tsx?raw'
import enDeliverySheet from '../src/popup/example/demos/DeliverySheetDemo.en-US.tsx?raw'
import enAddressCell from '../src/cell/example/demos/AddressCellDemo.en-US.tsx?raw'
import enImageGallery from '../src/image/example/demos/ImageGalleryDemo.en-US.tsx?raw'
import enImagePreview from '../src/image/example/demos/ImagePreviewDemo.en-US.tsx?raw'
import enBackdrop from '../src/overlay/example/demos/BackdropDemo.en-US.tsx?raw'
import enHover from '../src/hover/example/demos/HoverDemo.en-US.tsx?raw'
import enRipple from '../src/ripple/example/demos/RippleDemo.en-US.tsx?raw'
import enContext from '../src/context/example/demos/ContextDemo.en-US.tsx?raw'
import enThemeProvider from '../src/theme-provider/example/demos/ThemeProviderDemo.en-US.tsx?raw'
import ZhCheckboxEditor from '../src/checkbox/example/demos/CheckboxEditorDemo.zh-CN'
import ZhGrid from '../src/grid/example/demos/GridDemo.zh-CN'
import ZhIcon from '../src/icon/example/demos/IconDemo.zh-CN'
import ZhIconCatalog from '../src/icon/example/demos/IconCatalogDemo.zh-CN'
import ZhRate from '../src/rate/example/demos/RateDemo.zh-CN'
import ZhRateAppearance from '../src/rate/example/demos/RateAppearanceDemo.zh-CN'
import ZhRateRules from '../src/rate/example/demos/RateRulesDemo.zh-CN'
import EnRadioOptions from "../src/radio/example/demos/group-options.en-US.tsx"
import enRadioOptionsSource from "../src/radio/example/demos/group-options.en-US.tsx?raw"
import ZhRadioOptions from "../src/radio/example/demos/group-options.zh-CN.tsx"
import zhRadioOptionsSource from "../src/radio/example/demos/group-options.zh-CN.tsx?raw"
import ZhRadio from '../src/radio/example/demos/RadioDemo.zh-CN'
import ZhCheckbox from '../src/checkbox/example/demos/CheckboxDemo.zh-CN'
import ZhEllipsis from '../src/ellipsis/example/demos/EllipsisDemo.zh-CN'
import ZhCollapse from '../src/collapse/example/demos/CollapseDemo.zh-CN'
import ZhAffix from '../src/affix/example/demos/AffixDemo.zh-CN'
import ZhAffixBottom from '../src/affix/example/demos/AffixBottomDemo.zh-CN'
import EnCheckboxEditor from '../src/checkbox/example/demos/CheckboxEditorDemo.en-US'
import EnGrid from '../src/grid/example/demos/GridDemo.en-US'
import EnIcon from '../src/icon/example/demos/IconDemo.en-US'
import EnIconCatalog from '../src/icon/example/demos/IconCatalogDemo.en-US'
import EnRate from '../src/rate/example/demos/RateDemo.en-US'
import EnRateAppearance from '../src/rate/example/demos/RateAppearanceDemo.en-US'
import EnRateRules from '../src/rate/example/demos/RateRulesDemo.en-US'
import EnRadio from '../src/radio/example/demos/RadioDemo.en-US'
import EnCheckbox from '../src/checkbox/example/demos/CheckboxDemo.en-US'
import EnEllipsis from '../src/ellipsis/example/demos/EllipsisDemo.en-US'
import EnCollapse from '../src/collapse/example/demos/CollapseDemo.en-US'
import EnAffix from '../src/affix/example/demos/AffixDemo.en-US'
import EnAffixBottom from '../src/affix/example/demos/AffixBottomDemo.en-US'
import zhCheckboxEditor from '../src/checkbox/example/demos/CheckboxEditorDemo.zh-CN.tsx?raw'
import zhGrid from '../src/grid/example/demos/GridDemo.zh-CN.tsx?raw'
import zhIcon from '../src/icon/example/demos/IconDemo.zh-CN.tsx?raw'
import zhIconCatalog from '../src/icon/example/demos/IconCatalogDemo.zh-CN.tsx?raw'
import zhRate from '../src/rate/example/demos/RateDemo.zh-CN.tsx?raw'
import zhRateAppearance from '../src/rate/example/demos/RateAppearanceDemo.zh-CN.tsx?raw'
import zhRateRules from '../src/rate/example/demos/RateRulesDemo.zh-CN.tsx?raw'
import zhRadio from '../src/radio/example/demos/RadioDemo.zh-CN.tsx?raw'
import zhCheckbox from '../src/checkbox/example/demos/CheckboxDemo.zh-CN.tsx?raw'
import zhEllipsis from '../src/ellipsis/example/demos/EllipsisDemo.zh-CN.tsx?raw'
import zhCollapse from '../src/collapse/example/demos/CollapseDemo.zh-CN.tsx?raw'
import zhAffix from '../src/affix/example/demos/AffixDemo.zh-CN.tsx?raw'
import zhAffixBottom from '../src/affix/example/demos/AffixBottomDemo.zh-CN.tsx?raw'
import enCheckboxEditor from '../src/checkbox/example/demos/CheckboxEditorDemo.en-US.tsx?raw'
import enGrid from '../src/grid/example/demos/GridDemo.en-US.tsx?raw'
import enIcon from '../src/icon/example/demos/IconDemo.en-US.tsx?raw'
import enIconCatalog from '../src/icon/example/demos/IconCatalogDemo.en-US.tsx?raw'
import enRate from '../src/rate/example/demos/RateDemo.en-US.tsx?raw'
import enRateAppearance from '../src/rate/example/demos/RateAppearanceDemo.en-US.tsx?raw'
import enRateRules from '../src/rate/example/demos/RateRulesDemo.en-US.tsx?raw'
import enRadio from '../src/radio/example/demos/RadioDemo.en-US.tsx?raw'
import enCheckbox from '../src/checkbox/example/demos/CheckboxDemo.en-US.tsx?raw'
import enEllipsis from '../src/ellipsis/example/demos/EllipsisDemo.en-US.tsx?raw'
import enCollapse from '../src/collapse/example/demos/CollapseDemo.en-US.tsx?raw'
import enAffix from '../src/affix/example/demos/AffixDemo.en-US.tsx?raw'
import enAffixBottom from '../src/affix/example/demos/AffixBottomDemo.en-US.tsx?raw'
import ZhInfiniteScroll from '../src/infinite-scroll/example/demos/InfiniteScrollDemo.zh-CN'
import EnInfiniteScroll from '../src/infinite-scroll/example/demos/InfiniteScrollDemo.en-US'
import zhInfiniteScroll from '../src/infinite-scroll/example/demos/InfiniteScrollDemo.zh-CN.tsx?raw'
import enInfiniteScroll from '../src/infinite-scroll/example/demos/InfiniteScrollDemo.en-US.tsx?raw'
import ZhBackTop from '../src/back-top/example/demos/BackTopDemo.zh-CN'
import EnBackTop from '../src/back-top/example/demos/BackTopDemo.en-US'
import zhBackTop from '../src/back-top/example/demos/BackTopDemo.zh-CN.tsx?raw'
import enBackTop from '../src/back-top/example/demos/BackTopDemo.en-US.tsx?raw'
import ZhSection from '../src/section/example/demos/SectionDemo.zh-CN'
import EnSection from '../src/section/example/demos/SectionDemo.en-US'
import zhSection from '../src/section/example/demos/SectionDemo.zh-CN.tsx?raw'
import enSection from '../src/section/example/demos/SectionDemo.en-US.tsx?raw'
import ZhPageHeader from '../src/page-header/example/demos/PageHeaderDemo.zh-CN'
import EnPageHeader from '../src/page-header/example/demos/PageHeaderDemo.en-US'
import zhPageHeader from '../src/page-header/example/demos/PageHeaderDemo.zh-CN.tsx?raw'
import enPageHeader from '../src/page-header/example/demos/PageHeaderDemo.en-US.tsx?raw'
import ZhSplitButton from '../src/split-button/example/demos/SplitButtonDemo.zh-CN'
import EnSplitButton from '../src/split-button/example/demos/SplitButtonDemo.en-US'
import zhSplitButton from '../src/split-button/example/demos/SplitButtonDemo.zh-CN.tsx?raw'
import enSplitButton from '../src/split-button/example/demos/SplitButtonDemo.en-US.tsx?raw'
import ZhMenu from '../src/menu/example/demos/MenuDemo.zh-CN'
import EnMenu from '../src/menu/example/demos/MenuDemo.en-US'
import zhMenu from '../src/menu/example/demos/MenuDemo.zh-CN.tsx?raw'
import enMenu from '../src/menu/example/demos/MenuDemo.en-US.tsx?raw'
import ZhTimeline from '../src/timeline/example/demos/TimelineDemo.zh-CN'
import EnTimeline from '../src/timeline/example/demos/TimelineDemo.en-US'
import zhTimeline from '../src/timeline/example/demos/TimelineDemo.zh-CN.tsx?raw'
import enTimeline from '../src/timeline/example/demos/TimelineDemo.en-US.tsx?raw'
import ZhProgressGroup from '../src/progress-group/example/demos/ProgressGroupDemo.zh-CN'
import EnProgressGroup from '../src/progress-group/example/demos/ProgressGroupDemo.en-US'
import zhProgressGroup from '../src/progress-group/example/demos/ProgressGroupDemo.zh-CN.tsx?raw'
import enProgressGroup from '../src/progress-group/example/demos/ProgressGroupDemo.en-US.tsx?raw'
import ZhProgress from '../src/progress/example/demos/ProgressDemo.zh-CN'
import EnProgress from '../src/progress/example/demos/ProgressDemo.en-US'
import zhProgress from '../src/progress/example/demos/ProgressDemo.zh-CN.tsx?raw'
import enProgress from '../src/progress/example/demos/ProgressDemo.en-US.tsx?raw'
import ZhResult from '../src/result/example/demos/ResultDemo.zh-CN'
import EnResult from '../src/result/example/demos/ResultDemo.en-US'
import zhResult from '../src/result/example/demos/ResultDemo.zh-CN.tsx?raw'
import enResult from '../src/result/example/demos/ResultDemo.en-US.tsx?raw'

export default function LayoutPage({english}: {english:boolean}) {
  function renderSource(zh: string, en: string) {
    return <DemoSource locale={english ? "en-US" : "zh-CN"} source={english ? en : zh} collapsible />
  }
  return <LocaleProvider locale={english ? "en-US" : "zh-CN"} messages={{"en-US":enUS,"zh-CN":zhCN}}><main className="ds-md-doc" lang={english ? 'en' : 'zh-CN'}>
    <h1 className="ds-md-heading ds-md-h1">{english ? 'Layout and feedback' : '布局与反馈'}</h1>
    {english ? <EnDemo/> : <ZhDemo/>}
    {renderSource(zh, en)}
    <section id="verification-code-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Pickup code' : '取件码'}</h2>
      {english ? <EnVerificationCode/> : <ZhVerificationCode/>}
      {renderSource(zhVerificationCode, enVerificationCode)}
    </section>
    <section id="input-number-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'InputNumber' : '数字输入框'}</h2>
      {english ? <EnInputNumber/> : <ZhInputNumber/>}
      {renderSource(zhInputNumber, enInputNumber)}
    </section>
    <section id="slider-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Slider' : '滑块'}</h2>
      {english ? <EnSlider/> : <ZhSlider/>}
      {renderSource(zhSlider, enSlider)}
      {english ? <EnSliderVertical/> : <ZhSliderVertical/>}
      {renderSource(zhSliderVertical, enSliderVertical)}
      {english ? <EnSliderGesture/> : <ZhSliderGesture/>}
      {renderSource(zhSliderGesture, enSliderGesture)}
    </section>
    <section id="input-tag-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Delivery cities' : '配送城市'}</h2>
      {english ? <EnInputTag/> : <ZhInputTag/>}
      {renderSource(zhInputTag, enInputTag)}
    </section>
    <section id="number-keyboard-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'NumberKeyboard' : '数字键盘'}</h2>
      {english ? <EnNumberKeyboard/> : <ZhNumberKeyboard/>}
      {renderSource(zhNumberKeyboard, enNumberKeyboard)}
    </section>
    <section id="tab-bar-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'TabBar' : '底部导航'}</h2>
      {english ? <EnTabBar/> : <ZhTabBar/>}
      {renderSource(zhTabBar, enTabBar)}
    </section>
    <section id="pull-refresh-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'PullRefresh' : '下拉刷新'}</h2>
      {english ? <EnPullRefresh/> : <ZhPullRefresh/>}
      {renderSource(zhPullRefresh, enPullRefresh)}
    </section>
    <section id="lazy-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Lazy images' : '图片懒加载'}</h2>
      {english ? <EnLazy/> : <ZhLazy/>}
      {renderSource(zhLazy, enLazy)}
    </section>
    <section id="fab-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Floating action button' : '浮动操作按钮'}</h2>
      {english ? <EnFab/> : <ZhFab/>}
      {renderSource(zhFab, enFab)}
    </section>
    <section id="carousel-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Trip preview" : "行程预览"}</h2>
      {english ? <EnCarousel/> : <ZhCarousel/>}
      {renderSource(zhCarousel, enCarousel)}
    </section>
    <section id="index-bar-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Station directory" : "车站索引"}</h2>
      {english ? <EnIndexBar/> : <ZhIndexBar/>}
      {renderSource(zhIndexBar, enIndexBar)}
    </section>
    <section id="message-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Draft notifications" : "草稿通知"}</h2>
      {english ? <EnMessage/> : <ZhMessage/>}
      {renderSource(zhMessage, enMessage)}
    </section>
    <section id="select-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Delivery stops" : "配送站点"}</h2>
      {english ? <EnSelect/> : <ZhSelect/>}
      {renderSource(zhSelect, enSelect)}
      <h2 className="ds-md-heading ds-md-h2">{english ? "Review owners" : "审核负责人"}</h2>
      {english ? <EnPeopleSelect/> : <ZhPeopleSelect/>}
      {renderSource(zhPeopleSelect, enPeopleSelect)}
      <h2 className="ds-md-heading ds-md-h2">{english ? "Team directory" : "团队通讯录"}</h2>
      {english ? <EnTeamDirectory/> : <ZhTeamDirectory/>}
      {renderSource(zhTeamDirectory, enTeamDirectory)}
    </section>
    <section id="search-field-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Find by name or code" : "按站名或编号查找"}</h2>
      {english ? <EnSearchField/> : <ZhSearchField/>}
      {renderSource(zhSearchField, enSearchField)}
    </section>
    <section id="search-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Find a stop" : "查找站点"}</h2>
      {english ? <EnSearch/> : <ZhSearch/>}
      {renderSource(zhSearch, enSearch)}
    </section>
    <section id="auto-complete-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Destination suggestions" : "目的地建议"}</h2>
      {english ? <EnAutoComplete/> : <ZhAutoComplete/>}
      {renderSource(zhAutoComplete, enAutoComplete)}
    </section>
    <section id="time-range-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Overnight service window" : "跨午夜服务时段"}</h2>
      {english ? <EnTimeRange/> : <ZhTimeRange/>}
      {renderSource(zhTimeRange, enTimeRange)}
    </section>
    <section id="time-range-seconds-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Time range with seconds" : "精确到秒的时间范围"}</h2>
      {english ? <EnTimeRangeSeconds/> : <ZhTimeRangeSeconds/>}
      {renderSource(zhTimeRangeSeconds, enTimeRangeSeconds)}
    </section>
    <section id="time-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Choose a pickup time" : "选择取件时间"}</h2>
      {english ? <EnTime/> : <ZhTime/>}
      {renderSource(zhTime, enTime)}
    </section>
    <section id="time-panel-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "TimePicker confirmation" : "TimePicker 面板确认"}</h2>
      {english ? <EnTimePanel/> : <ZhTimePanel/>}
      {renderSource(zhTimePanel, enTimePanel)}
    </section>
    <section id="mention-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Order filters" : "订单筛选"}</h2>
      {english ? <EnNavMenu/> : <ZhNavMenu/>}
      {renderSource(zhNavMenu, enNavMenu)}
      <h2 className="ds-md-heading ds-md-h2">{english ? "Mention a teammate" : "提及同事"}</h2>
      {english ? <EnMention/> : <ZhMention/>}
      {renderSource(zhMention, enMention)}
    </section>
    <section id="dialog-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Archive draft" : "归档草稿"}</h2>
      {english ? <EnDialog/> : <ZhDialog/>}
      {renderSource(zhDialog, enDialog)}
    </section>
    <section id="carousel-gallery-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? "Coastal stops" : "海岸站点"}</h2>
      {english ? <EnCarouselGallery/> : <ZhCarouselGallery/>}
      {renderSource(zhCarouselGallery, enCarouselGallery)}
    </section>
    <section id="upload-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Expense attachments' : '报销附件'}</h2>
      {english ? <EnUpload/> : <ZhUpload/>}
      {renderSource(zhUpload, enUpload)}
      {english ? <EnUploadEditor/> : <ZhUploadEditor/>}
      {renderSource(zhUploadEditor, enUploadEditor)}
    </section>
    <section id="cascader-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Cascader' : '级联选择器'}</h2>
      {english ? <EnCascader/> : <ZhCascader/>}
      {renderSource(zhCascader, enCascader)}
    </section>
    <section id="picker-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Picker' : '滚轮选择器'}</h2>
      {english ? <EnPicker/> : <ZhPicker/>}
      {renderSource(zhPicker, enPicker)}
    </section>
    <section id="delivery-region-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Cascading region picker' : '地区级联选择'}</h2>
      {english ? <EnDeliveryRegion/> : <ZhDeliveryRegion/>}
      {renderSource(zhDeliveryRegion, enDeliveryRegion)}
    </section>
    <section id="floating-panel-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Floating panel' : '浮动面板'}</h2>
      {english ? <EnFloatingPanel/> : <ZhFloatingPanel/>}
      {renderSource(zhFloatingPanel, enFloatingPanel)}
    </section>
    <section id="drag-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Drag' : '拖动'}</h2>
      {english ? <EnDrag/> : <ZhDrag/>}
      {renderSource(zhDrag, enDrag)}
    </section>
    <section id="swipe-cell-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Swipe cell' : '滑动单元格'}</h2>
      {english ? <EnSwipeCell/> : <ZhSwipeCell/>}
      {renderSource(zhSwipeCell, enSwipeCell)}
    </section>
    <section id="field-decorator-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Field decorator' : '字段外壳'}</h2>
      {english ? <EnFieldDecorator/> : <ZhFieldDecorator/>}
      {renderSource(zhFieldDecorator, enFieldDecorator)}
    </section>
    <section id="date-picker-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Date pickers' : '日期选择器'}</h2>
      {english ? <EnDatePicker/> : <ZhDatePicker/>}
      {renderSource(zhDatePicker, enDatePicker)}
    </section>
    <section id="signature-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Signature' : '签名板'}</h2>
      {english ? <EnSignature/> : <ZhSignature/>}
      {renderSource(zhSignature, enSignature)}
    </section>
    <section id="code-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Code' : '代码高亮'}</h2>
      {english ? <EnCode/> : <ZhCode/>}
      {renderSource(zhCode, enCode)}
    </section>
    <section id="tabs-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Tabs' : '标签页'}</h2>
      {english ? <EnTabs/> : <ZhTabs/>}
      {renderSource(zhTabs, enTabs)}
    </section>
    <section id="list-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'List' : '列表'}</h2>
      {english ? <EnList/> : <ZhList/>}
      {renderSource(zhList, enList)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Dispatch manifest' : '出库清单'}</h2>
      {english ? <EnTable/> : <ZhTable/>}
      {renderSource(zhTable, enTable)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Merge delivery routes' : '合并配送线路'}</h2>
      {english ? <EnTableSpan/> : <ZhTableSpan/>}
      {renderSource(zhTableSpan, enTableSpan)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Select depots' : '选择配送站'}</h2>
      {english ? <EnTableSelection/> : <ZhTableSelection/>}
      {renderSource(zhTableSelection, enTableSelection)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Expand delivery areas' : '展开配送区域'}</h2>
      {english ? <EnTableExpansion/> : <ZhTableExpansion/>}
      {renderSource(zhTableExpansion, enTableExpansion)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Virtual depot directory' : '虚拟滚动配送站目录'}</h2>
      {english ? <EnTableVirtual/> : <ZhTableVirtual/>}
      {renderSource(zhTableVirtual, enTableVirtual)}
    </section>
    <section id="skeleton-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Delivery preview' : '配送预览'}</h2>
      {english ? <EnSkeleton/> : <ZhSkeleton/>}
      {renderSource(zhSkeleton, enSkeleton)}
    </section>
    <section id="safe-area-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Footer safe area' : '页脚安全区'}</h2>
      {english ? <EnSafeArea/> : <ZhSafeArea/>}
      {renderSource(zhSafeArea, enSafeArea)}
    </section>
    <section id="tag-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Delivery tag' : '配送标签'}</h2>
      {english ? <EnTag/> : <ZhTag/>}
      {renderSource(zhTag, enTag)}
    </section>
    <section id="paper-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Parcel surface' : '包裹信息面板'}</h2>
      {english ? <EnPaper/> : <ZhPaper/>}
      {renderSource(zhPaper, enPaper)}
    </section>
    <section id="row-col-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Responsive delivery form' : '响应式配送表单'}</h2>
      {english ? <EnRowCol/> : <ZhRowCol/>}
      {renderSource(zhRowCol, enRowCol)}
    </section>
    <section id="space-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Workflow spacing' : '流程间距'}</h2>
      {english ? <EnSpace/> : <ZhSpace/>}
      {renderSource(zhSpace, enSpace)}
    </section>
    <section id="divider-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Section divider' : '分组分割线'}</h2>
      {english ? <EnDivider/> : <ZhDivider/>}
      {renderSource(zhDivider, enDivider)}
    </section>
    <section id="badge-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Unread message badge' : '未读消息徽标'}</h2>
      {english ? <EnBadge/> : <ZhBadge/>}
      {renderSource(zhBadge, enBadge)}
    </section>
    <section id="textarea-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Textarea' : '多行文本框'}</h2>
      {english ? <EnTextarea/> : <ZhTextarea/>}
      {renderSource(zhTextarea, enTextarea)}
      <h2 className="ds-md-heading ds-md-h2">{english ? "Parcel numbers" : "多行包裹编号"}</h2>
      {english ? <EnParcelNumbers/> : <ZhParcelNumbers/>}
      {renderSource(zhParcelNumbers, enParcelNumbers)}
      <h2 className="ds-md-heading ds-md-h2">{english ? "Edit handover notes" : "编辑交接记录"}</h2>
      {english ? <EnHandoverNotes/> : <ZhHandoverNotes/>}
      {renderSource(zhHandoverNotes, enHandoverNotes)}
    </section>
    <section id="watermark-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Watermark' : '水印'}</h2>
      {english ? <EnWatermark/> : <ZhWatermark/>}
      {renderSource(zhWatermark, enWatermark)}
    </section>
    <section id="steps-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Shipment progress' : '发货进度'}</h2>
      {english ? <EnSteps/> : <ZhSteps/>}
      {renderSource(zhSteps, enSteps)}
    </section>
    <section id="pagination-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Order pagination' : '订单分页'}</h2>
      {english ? <EnPagination/> : <ZhPagination/>}
      {renderSource(zhPagination, enPagination)}
    </section>
    <section id="loading-bar-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Loading progress' : '加载进度'}</h2>
      {english ? <EnLoadingBar/> : <ZhLoadingBar/>}
      {renderSource(zhLoadingBar, enLoadingBar)}
    </section>
    <section id="notice-bar-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Delivery notice' : '配送公告'}</h2>
      {english ? <EnNoticeBar/> : <ZhNoticeBar/>}
      {renderSource(zhNoticeBar, enNoticeBar)}
    </section>
    <section id="feedback-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Notification preferences' : '通知偏好'}</h2>
      {english ? <EnFeedback/> : <ZhFeedback/>}
      {renderSource(zhFeedback, enFeedback)}
      {english ? <EnAlertAppearance/> : <ZhAlertAppearance/>}
      {renderSource(zhAlertAppearance, enAlertAppearance)}
    </section>
    <section id="empty-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Empty state' : '空状态'}</h2>
      {english ? <EnEmpty/> : <ZhEmpty/>}
      {renderSource(zhEmpty, enEmpty)}
    </section>
    <section id="loading-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Loading state' : '加载状态'}</h2>
      {english ? <EnLoading/> : <ZhLoading/>}
      {renderSource(zhLoading, enLoading)}
    </section>
    <section id="loading-overlay-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Overlay on an existing element' : '为现有元素添加遮罩'}</h2>
      {english ? <EnOverlay/> : <ZhOverlay/>}
      {renderSource(zhOverlay, enOverlay)}
    </section>
    <section id="avatar-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Avatar' : '头像'}</h2>
      {english ? <EnAvatar/> : <ZhAvatar/>}
      {renderSource(zhAvatar, enAvatar)}
    </section>
    <section id="profile-image-fallback-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Profile image fallback' : '头像加载失败'}</h2>
      {english ? <EnProfileFallback/> : <ZhProfileFallback/>}
      {renderSource(zhProfileFallback, enProfileFallback)}
    </section>
    <section id="reviewers-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Reviewer group' : '审核人分组'}</h2>
      {english ? <EnReviewers/> : <ZhReviewers/>}
      {renderSource(zhReviewers, enReviewers)}
    </section>
    <section id="tooltip-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Tooltip' : '文字提示'}</h2>
      {english ? <EnTooltip/> : <ZhTooltip/>}
      {renderSource(zhTooltip, enTooltip)}
    </section>
    <section id="trigger-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Custom popup' : '自定义浮层'}</h2>
      {english ? <EnTrigger/> : <ZhTrigger/>}
      {renderSource(zhTrigger, enTrigger)}
    </section>
    <section id="switch-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Switch' : '开关'}</h2>
      {english ? <EnSwitch/> : <ZhSwitch/>}
      {renderSource(zhSwitch, enSwitch)}
    </section>
    <section id="switch-editor-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Save after confirmation' : '确认后保存'}</h2>
      {english ? <EnSwitchEditor/> : <ZhSwitchEditor/>}
      {renderSource(zhSwitchEditor, enSwitchEditor)}
    </section>
    <section id="form-example" className="example-group">
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Inherited form state' : '表单状态继承'}</h2>
      {english ? <EnForm/> : <ZhForm/>}
      {renderSource(zhForm, enForm)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Custom form fields' : '自定义表单字段'}</h2>
      {english ? <EnFormField/> : <ZhFormField/>}
      {renderSource(zhFormField, enFormField)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Standalone field validation' : '独立字段校验'}</h2>
      {english ? <EnFormValidation/> : <ZhFormValidation/>}
      {renderSource(zhFormValidation, enFormValidation)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Links' : '链接'}</h2>
      {english ? <EnLink/> : <ZhLink/>}
      {renderSource(zhLink, enLink)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Card' : '卡片'}</h2>
      {english ? <EnCard/> : <ZhCard/>}
      {renderSource(zhCard, enCard)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'CountTo' : '数字滚动'}</h2>
      {english ? <EnCountTo/> : <ZhCountTo/>}
      {renderSource(zhCountTo, enCountTo)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Statistic' : '统计数值'}</h2>
      {english ? <EnStatistic/> : <ZhStatistic/>}
      {renderSource(zhStatistic, enStatistic)}
      {english ? <EnGrowth/> : <ZhGrowth/>}
      {renderSource(zhGrowthSource, enGrowthSource)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Countdown' : '倒计时'}</h2>
      {english ? <EnCountdown/> : <ZhCountdown/>}
      {renderSource(zhCountdown, enCountdown)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Breadcrumb' : '面包屑'}</h2>
      {english ? <EnBreadcrumb/> : <ZhBreadcrumb/>}
      {renderSource(zhBreadcrumb, enBreadcrumb)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Menu' : '菜单'}</h2>
      {english ? <EnMenu/> : <ZhMenu/>}
      {renderSource(zhMenu, enMenu)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'SplitButton' : '分裂按钮'}</h2>
      {english ? <EnSplitButton/> : <ZhSplitButton/>}
      {renderSource(zhSplitButton, enSplitButton)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Page header' : '页头'}</h2>
      {english ? <EnPageHeader/> : <ZhPageHeader/>}
      {renderSource(zhPageHeader, enPageHeader)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Section' : '分区'}</h2>
      {english ? <EnSection/> : <ZhSection/>}
      {renderSource(zhSection, enSection)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Back to top' : '回到顶部'}</h2>
      {english ? <EnBackTop/> : <ZhBackTop/>}
      {renderSource(zhBackTop, enBackTop)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Infinite scroll' : '无限滚动'}</h2>
      {english ? <EnInfiniteScroll/> : <ZhInfiniteScroll/>}
      {renderSource(zhInfiniteScroll, enInfiniteScroll)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Affix' : '固钉'}</h2>
      {english ? <EnAffix/> : <ZhAffix/>}
      {renderSource(zhAffix, enAffix)}
      {english ? <EnAffixBottom/> : <ZhAffixBottom/>}
      {renderSource(zhAffixBottom, enAffixBottom)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Collapse' : '折叠面板'}</h2>
      {english ? <EnCollapse/> : <ZhCollapse/>}
      {renderSource(zhCollapse, enCollapse)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Ellipsis' : '文本省略'}</h2>
      {english ? <EnEllipsis/> : <ZhEllipsis/>}
      {renderSource(zhEllipsis, enEllipsis)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Checkbox' : '复选框'}</h2>
      {english ? <EnCheckbox/> : <ZhCheckbox/>}
      {renderSource(zhCheckbox, enCheckbox)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Radio' : '单选框'}</h2>
      {english ? <EnRadio/> : <ZhRadio/>}
      {renderSource(zhRadio, enRadio)}
      <h3 className="ds-md-heading ds-md-h3">{english ? 'Data-driven groups' : '通过数据声明分组'}</h3>
      {english ? <EnRadioOptions/> : <ZhRadioOptions/>}
      {renderSource(zhRadioOptionsSource, enRadioOptionsSource)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Rate' : '评分'}</h2>
      {english ? <EnRate/> : <ZhRate/>}
      {renderSource(zhRate, enRate)}
      {english ? <EnRateAppearance/> : <ZhRateAppearance/>}
      {renderSource(zhRateAppearance, enRateAppearance)}
      {english ? <EnRateRules/> : <ZhRateRules/>}
      {renderSource(zhRateRules, enRateRules)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Icon' : '图标'}</h2>
      {english ? <EnIcon/> : <ZhIcon/>}
      {renderSource(zhIcon, enIcon)}
      {english ? <EnIconCatalog/> : <ZhIconCatalog/>}
      {renderSource(zhIconCatalog, enIconCatalog)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Grid' : '网格'}</h2>
      {english ? <EnGrid/> : <ZhGrid/>}
      {renderSource(zhGrid, enGrid)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Confirm checkbox changes' : '复选框编辑确认'}</h2>
      {english ? <EnCheckboxEditor/> : <ZhCheckboxEditor/>}
      {renderSource(zhCheckboxEditor, enCheckboxEditor)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Theme provider' : '主题提供者'}</h2>
      {english ? <EnThemeProvider/> : <ZhThemeProvider/>}
      {renderSource(zhThemeProvider, enThemeProvider)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Global interaction settings' : '全局交互设置'}</h2>
      {english ? <EnContext/> : <ZhContext/>}
      {renderSource(zhContext, enContext)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Ripple' : '涟漪'}</h2>
      {english ? <EnRipple/> : <ZhRipple/>}
      {renderSource(zhRipple, enRipple)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Hover' : '悬停'}</h2>
      {english ? <EnHover/> : <ZhHover/>}
      {renderSource(zhHover, enHover)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Fabric sample' : '布料色样'}</h2>
      {english ? <EnImageThumbnail/> : <ZhImageThumbnail/>}
      {renderSource(zhImageThumbnail, enImageThumbnail)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Share options' : '分享方式'}</h2>
      {english ? <EnShareOptions/> : <ZhShareOptions/>}
      {renderSource(zhShareOptions, enShareOptions)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Delivery instructions' : '配送说明'}</h2>
      {english ? <EnDeliverySheet/> : <ZhDeliverySheet/>}
      {renderSource(zhDeliverySheet, enDeliverySheet)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Delivery address' : '配送地址'}</h2>
      {english ? <EnAddressCell/> : <ZhAddressCell/>}
      {renderSource(zhAddressCell, enAddressCell)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Trail map gallery' : '步道地图集'}</h2>
      {english ? <EnImageGallery/> : <ZhImageGallery/>}
      {renderSource(zhImageGallery, enImageGallery)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Image preview' : '图片预览'}</h2>
      {english ? <EnImagePreview/> : <ZhImagePreview/>}
      {renderSource(zhImagePreview, enImagePreview)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Overlay' : '背景层'}</h2>
      {english ? <EnBackdrop/> : <ZhBackdrop/>}
      {renderSource(zhBackdrop, enBackdrop)}
      <section id="elevation-example" className="example-group">
        <h2 className="ds-md-heading ds-md-h2">{english ? 'Elevation' : '阴影层级'}</h2>
        {english ? <EnElevation/> : <ZhElevation/>}
        {renderSource(zhElevation, enElevation)}
      </section>
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Built-in themes' : '内置主题'}</h2>
      {english ? <EnThemes/> : <ZhThemes/>}
      {renderSource(zhThemes, enThemes)}
      <section id="provider-example" className="example-group">
        <h2 className="ds-md-heading ds-md-h2">{english ? 'Local translations' : '局部语言配置'}</h2>
        {english ? <EnProvider/> : <ZhProvider/>}
        {renderSource(zhProvider, enProvider)}
      </section>
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Timeline' : '时间轴'}</h2>
      {english ? <EnTimeline/> : <ZhTimeline/>}
      {renderSource(zhTimeline, enTimeline)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Progress group' : '分组进度条'}</h2>
      {english ? <EnProgressGroup/> : <ZhProgressGroup/>}
      {renderSource(zhProgressGroup, enProgressGroup)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Progress' : '进度条'}</h2>
      {english ? <EnProgress/> : <ZhProgress/>}
      {renderSource(zhProgress, enProgress)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Result' : '结果页'}</h2>
      {english ? <EnResult/> : <ZhResult/>}
      {renderSource(zhResult, enResult)}
      <h2 className="ds-md-heading ds-md-h2">{english ? 'Field feedback' : '字段反馈'}</h2>
      {english ? <EnDetails/> : <ZhDetails/>}
      {renderSource(zhDetails, enDetails)}
    </section>
  </main></LocaleProvider>
}
