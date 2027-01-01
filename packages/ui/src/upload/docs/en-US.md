# Upload

Import `Upload` and `uploadProps` from `@maple-design/ui-react/upload` or from the package root. Import `@maple-design/ui-react/upload/style` when using the component on its own.

## Choosing and displaying attachments

Use `value` with `onChange` to control the file list, or pass `defaultValue` to initialize it. Each file has a stable `uid`. Set `autoUpload={false}` to let users choose files before calling the instance method `submit()`. [Manual upload example](../example/demos/Manual.en-US.tsx)

Use `triggerPosition="before"` to place the chooser before the list. The default is `"after"`. Keyboard navigation follows this order. Set `elevation={true}` for level 2 elevation on the chooser and default file items, or pass a numeric level. Set `ripple={false}` to turn off the chooser's press effect.

A custom `renderTrigger` receives `chooseFile`, `disabled` and `describedBy`. Set `initialTriggerInteractive` if it includes a button on the first render so that button handles keyboard and pointer activation.

Use `renderRemoveButton={({ file, index, remove }) => …}` to customize each removal action. Awaiting `remove()` waits for `beforeRemove`. A controlled list updates when its parent accepts the new `value`. Set `showRemoveButton={false}` to hide the action.

## Configuring defaults

Call `Upload.setPropsDefaults({ maxFiles: 3, triggerPosition: "before" })` at application startup. Explicit component props take precedence. Pass `{ maxFiles: undefined, triggerPosition: undefined }` to restore the built-in defaults. Each call to `uploadProps.defaultValue.default()` returns a new empty list.

## Editing attachments in a popup

With `editMode="popup"`, selecting, removing and clearing attachments updates the draft. Confirm publishes the file list. Cancel keeps the saved attachments and is available while files are being prepared. Set `autoUpload={false}` to defer network uploads. [View all examples](examples.en-US.md)

Picture list cards prefer `thumbnailUrl`, whereas the hosted `ImagePreviewGroup` viewer prefers each listed image's original high-resolution `url` and falls back to `thumbnailUrl` when `url` is omitted. When the list has no gallery images, calling `preview(file)` displays that file's `url` (or the URL resolved via `resolveUrl`).

While the editor is open, the instance method `getFiles()` reads the draft. After it closes, `getFiles()` reads the saved list. With a controlled `value`, the parent can accept the proposed files, rename them, or keep the previous list.

You can save instance methods while the same Upload stays mounted. After you reopen the editor, a saved `remove(file)` acts on the new draft. A pending removal approval from a closed editor leaves the saved list and the reopened draft intact.

With automatic uploads enabled, call the instance method `abort(file)` inside `onRead(file)` to hold that file. Other files in the selection continue uploading. Call `submit(file)` later to send the held file.

## Clipboard and controlled uploads

Pass clipboard files to `useUploader.addFiles()`. Plain text keeps its native paste behavior. In controlled mode, automatic uploads start once the parent accepts the proposal. Removing, resetting or unmounting releases local URLs from unaccepted proposals. The original request stays active until its replacement is accepted. [Open the bilingual examples](#components/upload)

## Hiding and retrying uploads

Hiding the upload with `Activity` in React 19.2 aborts in-flight requests. Interrupted files can be retried when the area becomes visible again. Stale results cannot overwrite a new attempt. The component preserves file status updates from the owner. [Open the bilingual example](#components/upload)

## Choosing and dropping files

The file chooser and drop zone filter files with `accept` before calling `beforeAdd`. If the async hook fails, `onRejected` reports both the initial file-type rejections and the hook rejections. Files submitted through `addFiles` can still be converted by `beforeAdd` before `accept` is applied. [File validation example](../example/demos/Validation.en-US.tsx)

## Dynamic presigned URLs and preview/download guards

When attachments live in OSS / S3 / MinIO, keep `UploadFileItem.url` and `thumbnailUrl` as plain strings and combine `resolveUrl(file, { action })`, `beforePreview`, `beforeDownload`, and `previewProps`:

- **Image Detection Priority**: `file.isImage` > component `isImage` > built-in inference (`type: 'image/*'` or image extensions > explicit non-image MIME/extensions like `.pdf` > extensionless ID-only items in `picture` / `picture-card` mode probe as images by default and fall back to file placeholders on load failure).
- **On-Demand Resolution & Caching**: Images without initial URLs resolve `thumbnail` on mount and reuse resolved `preview` URLs across modal close/reopen (refreshing once on 403 `onError`); non-image files make 0 mount requests and resolve only when previewed or downloaded.
- **Preview Routing**: Return `false` in `beforePreview` for custom takeover (sets `aria-busy` while pending and suppresses `onPreview`); built-in preview routes images to `ImagePreviewGroup`, videos to the video modal, and other files (such as PDFs) to a new browser tab (`window.open`).
- **Cross-Origin Download**: Browsers ignore `<a download>` on cross-origin URLs without `Content-Disposition: attachment`; use `beforeDownload` (`fetch/axios -> Blob -> return false`) to save cross-origin OSS or stream files locally without false `onDownload` analytics.

See [all examples](examples.en-US.md) for file selection, replacement, preview, controlled queues and confirmation.

[API reference](api.en-US.md)
