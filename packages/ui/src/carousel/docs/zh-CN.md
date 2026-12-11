# Carousel

聚焦轮播区域后，按左右方向键切换站点，按 Home 或 End 跳到首站或末站。

[行程预览](../example/demos/CarouselDemo.zh-CN.tsx)

[海岸站点](../example/demos/CarouselGalleryDemo.zh-CN.tsx)

使用对象形式的 `autoPlay` 时，焦点位于轮播内或指针悬停都会暂停播放。设置 `hoverToPause: false` 可以在悬停时继续播放。React Activity 隐藏并恢复轮播后，自动播放会重新计时。

可以从 `CarouselInstance` 的 ref 中保存 `next`、`prev`、`to` 和 `resize`。导航会使用当前的幻灯片列表、循环设置和回调。受控模式下，`to(page, { event: false })` 仍会调用 `onValueChange`。切换方向后，`resize()` 会按新方向重新测量。

## 受控切换、自定义指示器与自动尺寸

在预览中可拒绝或接受切换请求、用章节按钮定位，以及切换横纵方向并修改卡片宽高。 [查看可复制示例](#components/carousel)
