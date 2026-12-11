# 头像

```tsx
import { useState } from "react";

export default function ProfileAvatar() {
  const [work, setWork] = useState(false);
  return (
    <section>
      <MpAvatar size={48} shape={work ? "square" : "circle"}
        triggerAriaLabel="切换身份" triggerIcon={<span aria-hidden="true">↔</span>}
        onClick={() => setWork(value => !value)}>
        {work ? "林" : "小林"}
      </MpAvatar>
      <p>{work ? "工作身份" : "个人身份"}</p>
    </section>
  );
}
```

## 审核人分组

```tsx
export default function Reviewers() {
  return (
    <section>
      <MpAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "其他审核人" }}>
        <MpAvatar>小林</MpAvatar><MpAvatar>小周</MpAvatar><MpAvatar>小吴</MpAvatar>
      </MpAvatarGroup>
      <MpPopover title="审核状态" content="正在等待反馈。">
        <button type="button">查看状态</button>
      </MpPopover>
    </section>
  );
}
```

## 头像加载失败

```tsx
import { useState } from "react";

const broken = "data:image/png;base64,AA==";
const backup = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#dcebf5"/><g fill="#395979"><circle cx="24" cy="17" r="8"/><ellipse cx="24" cy="44" rx="16" ry="15"/></g></svg>'
);

export default function ProfileImageFallback() {
  const [useBackup, setUseBackup] = useState(false);
  return (
    <div>
      <MpAvatar size={48} imageUrl={useBackup ? backup : broken} alt="小林的头像"
        errorContent={<span role="img" aria-label="小林的头像">林</span>} />
      <button type="button" onClick={() => setUseBackup(value => !value)}>
        {useBackup ? "切换到失效照片" : "加载备用照片"}
      </button>
    </div>
  );
}
```

## 默认属性

通过包根或 avatar 子路径导入 `avatarProps`、`avatarGroupProps`。例如，`avatarProps.shape.validator("square")` 返回 true。使用 `Avatar.setPropsDefaults` 配置单头像默认值，使用 `Avatar.Group.setPropsDefaults` 配置头像组的形状、尺寸或显示数量。
