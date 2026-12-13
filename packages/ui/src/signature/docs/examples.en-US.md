## Basic examples

### Basic usage

<demo src="../example/demos/SignatureBasic.en-US.tsx"></demo>

### Custom stroke

<demo src="../example/demos/SignatureCustom.en-US.tsx"></demo>

### Stroke lifecycle

<demo src="../example/demos/SignatureLifecycle.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Image export

### Preview and clear

Sign with your finger, then preview the signature as PNG or JPEG. Clear the pad to start again.

<demo src="../example/demos/SignatureDemo.en-US.tsx"></demo>

## Customization

### Stroke color and width

Compare a blue pen configured by strokeStyle with a red pen that inherits CSS color.

<demo src="../example/demos/SignatureStrokeStyle.en-US.tsx"></demo>

## Writing sessions

### Reset or pause a stroke

The preview uses Activity from React 19.2. Ending a stroke is an interaction notification. Use the preview button to read the current image.

Arm the one-second pause and start a stroke. After the pad pauses, clear it before resuming, then preview the empty canvas.

<demo src="../example/demos/SignatureSession.en-US.tsx"></demo>
