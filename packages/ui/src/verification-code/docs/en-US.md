# VerificationCode

Every code cell uses `autocomplete="off"`.

Pasting into a middle cell preserves the preceding characters and overwrites cells from that position onward. If an earlier cell is empty, filling starts there. In controlled mode, `onFinish` fires when the parent accepts a changed value that fills the current `length`.

## Clearing in the editor

Confirming a clear restores `defaultValue` (an empty string by default) when `emptyValue` is omitted. Set `emptyValue={null}` to store null. Clearing does not fire `onFinish`. [Clearing in the editor](../example/demos/ClearPickupCode.en-US.tsx)

## Hiding the code field

With React 19.2’s `Activity`, the field retains the accepted code when hidden. It discards unfinished IME composition so editing and pasting can resume when the field is shown. [Resume an interrupted entry](../example/demos/RetainedPickupCode.en-US.tsx)

[API reference](api.en-US.md)
