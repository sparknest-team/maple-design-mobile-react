Select files by clicking or dragging, with image lists, previews and controlled uploads. Examples use local files and simulated requests.

## Basic examples

### Basic usage

Choose one or more local files and remove them from the list. Without `request`, files are read locally and stay `ready` without requests.

<demo src="../example/demos/Basic.en-US.tsx"></demo>

### List types

Switch between `text`, `picture` and `picture-card` using the same file list. Add or remove files, then switch layouts without losing the selection.

<demo src="../example/demos/ListTypes.en-US.tsx"></demo>

### Upload trigger position

Switch the entry between before and after the file list, then compare the three list types. The default places the entry after the list. Switching position keeps the selected files and their order.

<demo src="../example/demos/TriggerPosition.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Selection and validation

### Drag and drop

Click the drop zone or drag images into it, then click a thumbnail to preview. Touch devices can use the file picker.

<demo src="../example/demos/DragAndDrop.en-US.tsx"></demo>

### File validation

Accept images only, up to 3 files and 2 MiB per image. Rejections show a reason; remove an image to make room for another.

<demo src="../example/demos/Validation.en-US.tsx"></demo>

### Single file and replacement

Use `maxFiles={1}` with `reupload`. Click the replacement action to choose a new image; the list keeps one file.

<demo src="../example/demos/Replacement.en-US.tsx"></demo>

### Select a directory

Select a folder to list its files. Use ordinary multiple selection on browsers or devices without directory support.

For photos, use `accept="image/*"`. Leave `capture` unset or set `capture={false}` to keep the system file/photo picker. Use `capture` only for direct camera capture; available choices depend on the browser and device.

<demo src="../example/demos/Directory.en-US.tsx"></demo>

## Preview and states

### Image and video preview

Preview the included image (list cards prefer `thumbnailUrl` while the full-screen viewer prefers original `url` and accepts `previewProps`), or select a local video and click its thumbnail to play it (videos render a card cover `<img>` only when `thumbnailUrl` exists and stay separate from the image preview group). Turn preview off to disable the built-in viewer; combine `resolveUrl`, `beforePreview`, `beforeDownload`, and `onDownload` for private-storage presigned URLs, async takeover guards, and post-action analytics.

<demo src="../example/demos/Media.en-US.tsx"></demo>

### Readonly, disabled and reading mode

Switch the same data between editable, readonly, disabled and reading modes. Readonly keeps preview; disabled blocks interaction; reading mode shows the value without the upload editor.

<demo src="../example/demos/States.en-US.tsx"></demo>

### Custom trigger and preview

Customize the trigger and remove action with `renderTrigger` and `renderRemoveButton`, and use the `onPreview` callback to open a custom preview Dialog.

<demo src="../example/demos/CustomSurface.en-US.tsx"></demo>

## Upload workflow

### Manual upload, progress and retry

Choose files or add a sample, then start uploading. Cancel active uploads and retry a simulated first failure. A local timer simulates requests without sending files.

`beforeUpload` returning `false` or resolving to `false` is a business veto: no transport starts, the item stays `ready`, and neither `onError` nor `onRejected` is emitted. Throwing or rejecting is a preparation failure: no transport starts, the item becomes `error`, and the existing `onError(item)` callback reports the original cause as `item.error` exactly once. This callback covers preparation and transport failures; it does not imply an HTTP request was sent. Both outcomes permit a later submission with a valid hook result. Notification return Promises do not hold the preparation task open. Obsolete or canceled attempts cannot report a new `error`.

<demo src="../example/demos/Manual.en-US.tsx"></demo>

### Confirm before removing

Removing a file opens a confirmation Dialog. Cancel keeps the file; confirm removes it.

<demo src="../example/demos/ConfirmRemove.en-US.tsx"></demo>

### Externally managed upload state

Manage progress and results through the `onRead` callback. Add a sample and complete it to see the controlled list update; no built-in request is used.

<demo src="../example/demos/ExternalQueue.en-US.tsx"></demo>

## Composed examples

### External upload button

Hide the built-in trigger and call `chooseFile()` from an external button. Place the button before or after the list without changing the files.

<demo src="../example/demos/ExternalTrigger.en-US.tsx"></demo>

### Upload in a Dialog

Open a Dialog to select or drop images and preview them. Closing keeps the selection so you can continue next time.

<demo src="../example/demos/DialogUpload.en-US.tsx"></demo>

### Paste clipboard images

Paste images into the input area and use `useUploader.addFiles` to reuse reading and validation. Ordinary text keeps its native input behavior.

<demo src="../example/demos/ClipboardImages.en-US.tsx"></demo>
