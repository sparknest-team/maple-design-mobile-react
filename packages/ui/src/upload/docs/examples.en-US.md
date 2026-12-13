## Basic examples

### Basic usage

<demo src="../example/demos/Basic.en-US.tsx"></demo>

### List types

<demo src="../example/demos/ListTypes.en-US.tsx"></demo>

### Upload trigger position

<demo src="../example/demos/TriggerPosition.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Selection and validation

### Drag and drop

<demo src="../example/demos/DragAndDrop.en-US.tsx"></demo>

### File validation

Accepts up to three images of 2 MiB each.

<demo src="../example/demos/Validation.en-US.tsx"></demo>

### Single file and replacement

Replacement remains available at the file limit. An accepted replacement keeps the original list position.

<demo src="../example/demos/Replacement.en-US.tsx"></demo>

### Select a directory

<demo src="../example/demos/Directory.en-US.tsx"></demo>

## Preview and states

### Image and video preview

Choose an image or video. Open the preview from the file list.

<demo src="../example/demos/Media.en-US.tsx"></demo>

### Readonly, disabled and reading mode

In read-only mode, the sample file can still be downloaded. Switch to Disabled to verify that the download action is unavailable.

<demo src="../example/demos/States.en-US.tsx"></demo>

### Custom trigger and preview

<demo src="../example/demos/CustomSurface.en-US.tsx"></demo>

## Upload workflow

### Manual upload, progress and retry

Choose files or add a sample, then start the upload. Cancel a transfer or simulate a failure on the first attempt and retry.

<demo src="../example/demos/Manual.en-US.tsx"></demo>

### Confirm before removing

<demo src="../example/demos/ConfirmRemove.en-US.tsx"></demo>

### Externally managed upload state

<demo src="../example/demos/ExternalQueue.en-US.tsx"></demo>

## Composed examples

### External upload button

<demo src="../example/demos/ExternalTrigger.en-US.tsx"></demo>

### Upload in a Dialog

<demo src="../example/demos/DialogUpload.en-US.tsx"></demo>

### Paste clipboard images

<demo src="../example/demos/ClipboardImages.en-US.tsx"></demo>

## Additional examples

### Approve after accept filtering

<demo src="../example/demos/InvoiceIntake.en-US.tsx"></demo>

### Review attachment count

<demo src="../example/demos/UploadDemo.en-US.tsx"></demo>

### Help outside the trigger

The help text is rendered in a Portal outside the upload trigger. Clicking it leaves the request count at zero. The help button calls `chooseFile` directly, and clicking the upload trigger goes through `requestChoose`.

<demo src="../example/demos/PortalTriggerHelp.en-US.tsx"></demo>

### Cancel and retry after hiding

<demo src="../example/demos/UploadPauseAndRetry.en-US.tsx"></demo>

### Replacing an attachment during confirmation

Click Delete for the draft invoice, then replace it with the final invoice and click Delete again. You can approve each removal separately. Only approving the final invoice removes the current attachment.

<demo src="../example/demos/ReplacePendingRemoval.en-US.tsx"></demo>

### Accept or discard an upload proposal

A file is submitted once the application accepts it. Discarding the proposal preserves the accepted list.

<demo src="../example/demos/StagedUpload.en-US.tsx"></demo>

### Save and cancel attachment drafts

Confirm to save the draft or cancel to keep the saved list.

<demo src="../example/demos/UploadEditorDemo.en-US.tsx"></demo>

### Preview the requested image

Open the green image and navigate to the blue image in the gallery. Open the external orange image to see it on its own.

<demo src="../example/demos/UploadExactPreview.en-US.tsx"></demo>

### Resume a local image

This example uses React 19.2. Add a local image, hide the attachment area and show it again. Open the same image in the preview, then remove it from the list to release its local URL.

<demo src="../example/demos/UploadRetainedLocalImage.en-US.tsx"></demo>
