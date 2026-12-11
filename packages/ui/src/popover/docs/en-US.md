# Popover

```tsx
export default function Reviewers() {
  return (
    <section>
      <MpAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <MpAvatar>Ada</MpAvatar><MpAvatar>Kai</MpAvatar><MpAvatar>Jo</MpAvatar>
      </MpAvatarGroup>
      <MpPopover title="Review status" content="Waiting for feedback.">
        <button type="button">View status</button>
      </MpPopover>
    </section>
  );
}
```

In controlled mode, clicking the trigger requests a change through `onOpenChange`. When the parent updates `open`, opening fires `onOpen` followed by `onOpened`, and closing fires `onClose` followed by `onClosed`. Set `duration={{ enter: 120, leave: 80 }}` to specify each duration in milliseconds. Reversing a transition cancels its completion callback. The panel retains its content and input values by default. Set `unmountOnClose` to remove it after the leave transition.

Import `popoverProps` from the package root or the component subpath. Use `Popover.setPropsDefaults` to configure defaults. Explicit instance props take precedence.
