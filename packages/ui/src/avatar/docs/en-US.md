# Avatar

```tsx
import { useState } from "react";

export default function ProfileAvatar() {
  const [work, setWork] = useState(false);
  return (
    <section>
      <MpAvatar size={48} shape={work ? "square" : "circle"}
        triggerAriaLabel="Switch profile" triggerIcon={<span aria-hidden="true">↔</span>}
        onClick={() => setWork(value => !value)}>
        {work ? "AL" : "A"}
      </MpAvatar>
      <p>{work ? "Work profile" : "Personal profile"}</p>
    </section>
  );
}
```

## Reviewer group

```tsx
export default function Reviewers() {
  return (
    <section>
      <MpAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <MpAvatar>Ada</MpAvatar><MpAvatar>Kai</MpAvatar><MpAvatar>Jo</MpAvatar>
      </MpAvatarGroup>
      <MpPopover title="Review status" content="Waiting for feedback.">
        <MpButton>View status</MpButton>
      </MpPopover>
    </section>
  );
}
```

## Profile image fallback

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
      <MpAvatar size={48} imageUrl={useBackup ? backup : broken} alt="Ada’s profile photo"
        errorContent={<span role="img" aria-label="Ada’s profile photo">AL</span>} />
      <MpButton onClick={() => setUseBackup(value => !value)}>
        {useBackup ? "Try broken photo" : "Load backup photo"}
      </MpButton>
    </div>
  );
}
```

## Dynamic presigned avatars and 403 refresh

When profile photos are hosted in private OSS / S3 buckets, pass `resolveUrl` while keeping `imageUrl` as a plain string: an initial short-lived `imageUrl` renders immediately with zero extra requests and retries once via `resolveUrl` if loading fails, while omitting `imageUrl` displays the loading placeholder and resolves the signed URL on mount (or when entering the viewport with `lazy`).

## Default props

The package root and avatar entry export `avatarProps` and `avatarGroupProps`. For example, `avatarProps.shape.validator("square")` returns true. Configure standalone avatars with `Avatar.setPropsDefaults` and group shape, size or visible count with `Avatar.Group.setPropsDefaults`.
