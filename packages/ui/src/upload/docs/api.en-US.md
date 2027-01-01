## API

Import `Upload`, `useUploader` and types `UploadProps`, `UploadInstance`, `UploadFileItem`, `UploadRejectedFile` from `@maple-design/ui-react/upload`. The stylesheet is `@maple-design/ui-react/upload/style`.

### Upload Props

Each `UploadFileItem` carries a stable `uid`, `status` and `percent`, along with optional `File`, `url`, `thumbnailUrl`, `duration`, `response` and `error` fields. List thumbnails (`picture` / `picture-card`) prefer lightweight `thumbnailUrl` (falling back to `url`), whereas opening the built-in `ImagePreviewGroup` viewer prefers high-resolution `url` (falling back to `thumbnailUrl`); video items render a cover `<img>` in the thumbnail box only when `thumbnailUrl` (or a `resolveUrl` cover) exists and always open in the video popup rather than the image preview group.

For private object storage (OSS / S3 / MinIO presigned URLs), `file.url` and `file.thumbnailUrl` remain plain strings (resolved URLs are cached internally without mutating controlled form JSON):

- **Image Detection Priority**: `file.isImage` > component `isImage` > built-in inference (`type: 'image/*'` or image extensions > explicit non-image MIME/extensions like `.pdf` > extensionless ID-only items in `picture` / `picture-card` mode probe as images by default and fall back to file placeholders on load failure).
- **On-Demand Resolution & Caching**: Images without initial URLs resolve `thumbnail` once on mount and reuse resolved `preview` URLs across modal close/reopen (refreshing once on 403 `onError`); non-image files make 0 mount requests and resolve only when previewed or downloaded.
- **Preview Routing**: Return `false` in `beforePreview` for custom takeover (sets `aria-busy` while pending and suppresses `onPreview`); built-in preview routes images to `ImagePreviewGroup`, videos to the video modal, and other files (such as PDFs) to a new browser tab (`window.open`).
- **Cross-Origin Download**: Browsers ignore `<a download>` on cross-origin URLs without `Content-Disposition: attachment`; use `beforeDownload` (`fetch/axios -> Blob -> return false`, or `JSBridge`) to save cross-origin OSS or stream files locally without false `onDownload` analytics.

Local object URLs (`'object-url'`) remain valid while referenced by an accepted file or an open preview. Automatic submission starts after all selected files report `onRead`; if the field becomes `disabled` or `readOnly` mid-upload, in-flight requests still update the queue while `onProgress`, `onSuccess` and `onError` callbacks are suppressed. A `disabled` field blocks download activation, whereas `readOnly` fields still allow previewing and downloading. If a controlled item keeps its `uid` while its `File` or `url` changes during `beforeRemove`, the new attachment can run its own removal confirmation while the older result leaves the current list intact; changing the `url` of a URL-only item cancels its previous request and ignores late callbacks; retrying the same file synchronously inside `onChange` supersedes the previous attempt's pending completion callback; and if `abort()` synchronously replaces a controlled entry, cancelling or removing the old entry leaves the replacement intact. Dismissing the deferred popup editor stops queued chooser, intake, removal and upload actions, while keeping a controlled editor open allows subsequent actions normally.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled array of upload queue items. | `UploadFileItem[] \| null` | `undefined` |
| `defaultValue` | Initial queue items in uncontrolled mode. | `UploadFileItem[]` | `[]` |
| `accept` | Accepted MIME types or file extensions. | `string` | - |
| `multiple` | Allows choosing multiple files at once. | `boolean` | `false` |
| `directory` | Enables directory selection. | `boolean` | `false` |
| `capture` | Mobile camera/microphone capture attribute. | `boolean \| 'user' \| 'environment'` | - |
| `draggable` | Enables drag-and-drop intake (`dragOver` persists across descendants of the same drop zone, clears when disabled, and routes nested drops to the closest enabled drop zone under the pointer). | `boolean` | `false` |
| `reupload` | Enables replacing an existing file item. | `boolean` | `false` |
| `maxFiles` | Maximum number of files allowed in the queue. | `number` | - |
| `maxFileSize` | Maximum size of an individual file in bytes. | `number` | - |
| `maxTotalSize` | Maximum combined size of all files in bytes. | `number` | - |
| `autoUpload` | Dispatches uploads automatically after selected files finish reading (when `request` is provided). | `boolean` | `true` |
| `request` | Managed async upload executor receiving `(file, { signal, onProgress })` and returning a `Promise`; automatically manages `AbortController` (aborting `signal` on cancel, replace, deactivation, or unmount), advances to `'success'` on resolve (merging non-empty `url` / `thumbnailUrl` fields when returned), and advances to `'error'` on reject (ignoring aborted requests). | `(file: UploadFileItem, context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void }) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } \| void>` | - |
| `resolveType` | Local file resolution mode. | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` |
| `createThumbnailUrl` | Custom sync or async thumbnail URL generator. | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | - |
| `resolveUrl` | On-demand presigned URL resolver and single-retry 403 refresher receiving `(file, { action })` for `'thumbnail'`, `'preview'`, and `'download'` without mutating `UploadFileItem`. | `(file: UploadFileItem, context: { action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `listType` | Visual file list layout. | `'text' \| 'picture' \| 'picture-card'` | `'text'` |
| `isImage` | Custom image detector controlling thumbnail rendering, auto-`thumbnail` resolution, and `ImagePreviewGroup` routing; overridden by `file.isImage` and takes precedence over built-in inference. | `boolean \| ((file: UploadFileItem) => boolean)` | - |
| `imageFit` | Object-fit mode for thumbnail images. | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `triggerPosition` | Places the upload trigger before or after the file list. | `'before' \| 'after'` | `'after'` |
| `initialTriggerInteractive` | Marks the trigger interactive during initial render. | `boolean` | `false` |
| `beforeChoose` | Async guard before opening the native file chooser; shows pending feedback and locks duplicate clicks while pending, and aborts opening the chooser when returning `false` or rejecting. | `(event: Event) => boolean \| void \| Promise<boolean \| void>` | - |
| `preview` | Enables built-in image and video previewing. | `boolean` | `true` |
| `previewProps` | Viewer props forwarded to the hosted `ImagePreviewGroup` (such as `actionsLayout`, `loop`, or `interaction`), automatically bridged with `Upload`'s `resolveUrl`, `beforeDownload`, and `onDownload`. | `Partial<ImagePreviewGroupProps>` | - |
| `showFileList` | Shows or hides the file queue list. | `boolean` | `true` |
| `showUploadButton` | Shows or hides the upload trigger button. | `boolean` | `true` |
| `showPreviewButton` | Shows preview controls on file items. | `boolean` | `true` |
| `showRemoveButton` | Shows remove controls on file items. | `boolean` | `true` |
| `showRetryButton` | Shows retry controls on failed items. | `boolean` | `true` |
| `showCancelButton` | Shows cancel controls on in-flight items. | `boolean` | `true` |
| `showDownloadButton` | Shows download controls on uploaded items. | `boolean` | `false` |
| `beforeAdd` | Filters or transforms raw `File` arrays before intake. | `(files: File[]) => File[] \| Promise<File[]>` | - |
| `beforeRead` | Validates or replaces an individual `File` before reading. | `(file: File) => boolean \| File \| Promise<boolean \| File>` | - |
| `beforeUpload` | Validates or replaces the payload before uploading. | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | - |
| `beforeRemove` | Confirmation guard before removing an item. | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | - |
| `beforePreview` | Async guard before built-in preview receiving `(file, { url })`; shows pending feedback and locks duplicate clicks while pending, and aborts built-in preview and `onPreview` when returning `false` or rejecting. | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `beforeDownload` | Async guard before downloading receiving `(file, { url })`; disables the item's download button while pending, and aborts built-in download and `onDownload` when returning `false` or rejecting (for `fetch + Blob` or `JSBridge` takeover). | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `elevation` | Surface shadow elevation level. | `boolean \| number` | `false` |
| `ripple` | Enables press ripple feedback. | `boolean` | `true` |
| `disabled` | Disables uploading, removing and downloading. | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Prevents queue modifications while keeping preview and download available. | `boolean` | `undefined` |
| `editMode` | In-place direct editing or deferred popup draft editing. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `openTriggerTarget` | Pointer target for opening the deferred popup editor. | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | Mount container for preview and deferred editor popups. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Guard run before committing a deferred popup draft. | `FormBeforeFieldCommit<UploadFileItem[] \| null>` | - |
| `clearable` | Enables clearing the draft inside the popup editor. | `boolean` | `false` |
| `emptyValue` | Value or factory written when cleared. | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `undefined` |
| `emptyValues` | Custom values treated as empty. | `readonly unknown[]` | - |
| `placeholder` | Trigger placeholder text when empty in popup editing. | `string` | - |
| `readPretty` | Renders a read-pretty file summary. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in `readPretty` mode. | `string` | `'-'` |

### Upload Slots

Only clicks inside the DOM trigger run the default file chooser automatically; controls rendered inside a `Portal` should call `scope.chooseFile()` explicitly.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTrigger` | `(scope: { chooseFile: () => Promise<void>; dragOver: boolean; disabled: boolean; describedBy: string \| undefined }) => ReactNode` | Customizes the upload chooser and drop-zone trigger. |
| `renderItem` | `(scope: { file: UploadFileItem; index: number; remove: () => Promise<void>; retry: () => Promise<void>; abort: () => void; replace: () => Promise<void> }) => ReactNode` | Customizes each file row and its action bindings. |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | Customizes the per-item remove control. |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | Customizes the `readPretty` file summary. |

### Upload Events

Progress and completion callbacks carry the current queue entry's latest filename, URL and metadata.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(files: UploadFileItem[] \| null, changed?: UploadFileItem) => void` | Fired when the queue changes, receiving the next file list first and optionally the changed item. |
| `onRead` | `(file: UploadFileItem) => void` | Fired once a selected file finishes reading and thumbnail preparation. |
| `onProgress` | `(file: UploadFileItem, event: UploadProgressEvent) => void` | Fired on upload progress updates. |
| `onSuccess` | `(file: UploadFileItem) => void` | Fired when a file finishes uploading successfully. |
| `onError` | `(file: UploadFileItem) => void` | Fired when a file upload fails. |
| `onRejected` | `(files: UploadRejectedFile[]) => void` | Reports rejected files and their `UploadRejectedReason`. |
| `onExceed` | `(files: File[], current: UploadFileItem[]) => void` | Reports excess files blocked by `maxFiles`. |
| `onRemove` | `(file: UploadFileItem) => void` | Fired after an item is removed from the queue. |
| `onReplace` | `(file: UploadFileItem, previous: UploadFileItem) => void` | Fired when an item is replaced with a new file. |
| `onPreview` | `(file: UploadFileItem, event: UploadPreviewEvent) => void` | Notification fired after `beforePreview` approves (`event.url` exposes the resolved preview URL); still supports synchronous `event.preventDefault()`, while async validation or takeover should use `beforePreview`. |
| `onDownload` | `(file: UploadFileItem, context: { url: string \| undefined }) => void` | Pure post-action notification fired with `{ url }` after built-in list or preview-toolbar download executes, suitable for lossless analytics. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### Upload Methods

`ref` exposes `UploadInstance`. Calling `abort()` without a file cancels active requests and stops queued automatic uploads; files that have not yet started keep their status and can be submitted manually via `submit()`.

| Method | Signature | Description |
| --- | --- | --- |
| `chooseFile` | `() => Promise<void>` | Opens the native file chooser dialog. |
| `submit` | `(file?: UploadFileItem) => Promise<void>` | Starts uploading a specific item or all ready items in the queue. |
| `retry` | `(file: UploadFileItem) => Promise<void>` | Retries uploading a failed or canceled item. |
| `abort` | `(file?: UploadFileItem) => void` | Aborts a specific active upload or all active uploads. |
| `remove` | `(file: UploadFileItem) => Promise<void>` | Requests removing an item through `beforeRemove`. |
| `replace` | `(file: UploadFileItem, replacement?: File) => Promise<void>` | Replaces an item with `replacement` or by opening the file chooser. |
| `reset` | `() => void` | Aborts active uploads and clears the internal queue. |
| `clearSuccess` | `() => void` | Removes all `'success'` items from the queue. |
| `clearError` | `() => void` | Removes all `'error'` items from the queue. |
| `getFiles` | `(status?: UploadStatus) => UploadFileItem[]` | Returns cloned queue entries, optionally filtered by `UploadStatus`. |
| `preview` | `(file: UploadFileItem) => void` | Opens the built-in preview for `file` (including standalone items outside the queue). |
| `closePreview` | `() => void` | Closes the currently open built-in preview modal. |

## Types

```ts
import {
  Upload,
  useUploader,
  type UploadEmits,
  type UploadExpose,
  type UploadFileItem,
  type UploadInstance,
  type UploadItemSlotProps,
  type UploadPreviewEvent,
  type UploadProgressEvent,
  type UploadProps,
  type UploadRejectedFile,
  type UploadRejectedReason,
  type UploadSlots,
  type UploadStatus,
  type UploadStyleProps,
  type UploadThumbnailOptions,
  type UploadTriggerSlotProps,
} from '@maple-design/ui-react'
```

### UploadFileItem

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `uid` | Stable unique identifier for the queue item (required). | `string` | - |
| `status` | Current upload lifecycle status (required). | `UploadStatus` | - |
| `percent` | Upload progress percentage `0 ~ 100` (required). | `number` | - |
| `name` | Display filename. | `string` | - |
| `url` | File or high-resolution original image URL (always a plain string). | `string` | - |
| `thumbnailUrl` | Lightweight list thumbnail or video cover URL (always a plain string). | `string` | - |
| `type` | File MIME type (for example `'image/png'` or `'application/pdf'`). | `string` | - |
| `size` | File size in bytes. | `number` | - |
| `isImage` | Explicit per-item image flag taking precedence over component `isImage` and built-in extension/MIME inference. | `boolean` | - |
| `fit` | Per-item thumbnail object-fit override for `imageFit`. | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | - |
| `duration` | Video duration in seconds. | `number` | - |
| `file` | Associated local `File` object. | `File` | - |
| `response` | Server response payload on upload success. | `unknown` | - |
| `error` | Error payload on upload failure. | `unknown` | - |

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-upload-action-size` | `var(--mp-sys-control-touch-target)` | `height`, `width` |
| `--mp-upload-color-active` | `var(--mp-sys-color-action-primary)` | `accent-color`, `border-color` |
| `--mp-upload-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-upload-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-upload-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-upload-card-size` | `calc(var(--mp-sys-control-height-md) * 2)` | `height`, `min-height`, `width` |
| `--mp-upload-disabled-opacity` | `0.56` | `opacity` |
| `--mp-upload-duration-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-upload-duration-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-upload-duration-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-upload-duration-padding` | `var(--mp-sys-space-1) var(--mp-sys-space-2)` | `padding` |
| `--mp-upload-duration-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-upload-error-color` | `var(--mp-sys-color-content-danger)` | `border-color`, `color` |
| `--mp-upload-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-upload-gap` | `var(--mp-sys-space-4)` | `gap` |
| `--mp-upload-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-upload-item-min-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-upload-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-upload-progress-height` | `var(--mp-sys-space-2)` | `height` |
| `--mp-upload-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-upload-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-upload-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-upload-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-upload-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-upload-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-upload-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-upload-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-upload-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-upload-thumb-size` | `var(--mp-sys-control-height-lg)` | `height`, `width` |
| `--mp-upload-trigger-draggable-min-height` | `calc(var(--mp-sys-control-height-md) * 2)` | `min-height` |
| `--mp-upload-trigger-min-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-upload-trigger-padding-horizontal` | `var(--mp-sys-space-6)` | `padding-inline` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-upload-action-size: var(--mp-sys-control-touch-target);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
