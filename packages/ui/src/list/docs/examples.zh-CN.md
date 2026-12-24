`scrollIntoView` 仅在虚拟模式可用，参数与内部 VirtualList 的 `scrollTo` 一致，不等同于原生 DOM 的 `scrollIntoView`。

纯展示型列表。分页加载请组合使用 `InfiniteScroll`。

```tsx
<MpList
  data={items}
  size="md"
  bordered
  header="联系人"
  empty="暂无联系人"
  footer={`共 ${items.length} 项`}
  renderItem={({ item, index }) => (
    <MpListItem prefix={index + 1} suffix={item.phone}>
      {item.name}
    </MpListItem>
  )}
/>
```

也可以直接传入 `children`。`children` 与 `data` 同时存在时，`children` 优先，`renderItem` 不会被调用。

```tsx
<MpList data={items} renderItem={({ item }) => <MpListItem>{String(item)}</MpListItem>}>
  <MpListItem>子内容优先渲染</MpListItem>
</MpList>
```

`loading` 表示整张列表首次加载或刷新，不表示下一页正在加载。空列表加载时不会同时显示空态。

## 基础示例

### basic usage

<demo src="../example/demos/ListBasic.zh-CN.tsx"></demo>

## 外观与状态

### states

<demo src="../example/demos/ListStates.zh-CN.tsx"></demo>

## 滚动与虚拟列表

### 容器滚动

<demo src="../example/demos/BoundedScroll.zh-CN.tsx"></demo>

### 虚拟定位

示例使用 `Space direction="column"` 将操作区放在列表上方，列表独占可用宽度；`estimatedSize` 是未测量行的估计高度，不要求业务行采用固定高度。

定位优先使用已渲染行的真实边界，行高测量会同步更新虚拟留白。程序滚动触发的渲染保留当前对齐；不同位置的原生滚动、新命令、数据替换、停用或卸载会取消旧补偿。`auto` 对已完整可见行不改变滚动位置和渲染窗口。支持 `ResizeObserver` 时，已观察根节点的尺寸变化会更新测量；任意布局变化不保证持续追踪。

<demo src="../example/demos/virtual-navigation.zh-CN.tsx"></demo>

### manual usage

<demo src="../example/demos/ListManual.zh-CN.tsx"></demo>

## 生命周期

### 保留命令与 KeepAlive 生命周期

React `Activity` 重新激活时，虚拟列表恢复最近记录的纵向和横向滚动位置；内容或容器尺寸变化时，位置受当前可滚动范围限制。重新激活时发出的新滚动命令优先。

<demo src="../example/demos/ListLifecycle.zh-CN.tsx"></demo>
