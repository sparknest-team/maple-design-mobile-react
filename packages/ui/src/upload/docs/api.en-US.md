## Upload API

Import `Upload`, `useUploader` and types `UploadProps`, `UploadInstance`, `UploadFileItem`, `UploadRequestOptions`, `UploadRejectedFile` from `@maple-design/ui-react/upload`. The stylesheet is `@maple-design/ui-react/upload/style`.

### Props

Each `UploadFileItem` carries a stable `uid`, `status` and `percent`, along with optional `File`, `url`, `thumbnailUrl`, `duration`, `response` and `error` fields. Local object URLs (`'object-url'`) remain valid while referenced by an accepted file or an open preview. Automatic submission starts after all selected files report `onRead`; if the field becomes `disabled` or `readOnly` mid-upload, in-flight requests still update the queue while `onProgress`, `onSuccess` and `onError` callbacks are suppressed. A `disabled` field cancels download link activation, whereas `readOnly` fields still allow downloading. If a controlled item keeps its `uid` while its `File` or `url` changes during `beforeRemove`, the new attachment can run its own removal confirmation while the older result leaves the current list intact; changing the `url` of a URL-only item cancels its previous request and ignores late callbacks; retrying the same file synchronously inside `onValueChange` supersedes the previous attempt's pending completion callback; and if `abort()` synchronously replaces a controlled entry, cancelling or removing the old entry leaves the replacement intact. Dismissing the deferred popup editor stops queued chooser, intake, removal and upload actions, while keeping a controlled editor open allows subsequent actions normally.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `UploadFileItem[] \| null` | `undefined` | Controlled array of upload queue items. |
| `defaultValue` | `UploadFileItem[]` | `[]` | Initial queue items in uncontrolled mode. |
| `accept` | `string` | - | Accepted MIME types or file extensions. |
| `multiple` | `boolean` | `false` | Allows choosing multiple files at once. |
| `directory` | `boolean` | `false` | Enables directory selection. |
| `capture` | `boolean \| 'user' \| 'environment'` | - | Mobile camera/microphone capture attribute. |
| `draggable` | `boolean` | `false` | Enables drag-and-drop intake (`dragOver` persists across descendants of the same drop zone, clears when disabled, and routes nested drops to the closest enabled drop zone under the pointer). |
| `reupload` | `boolean` | `false` | Enables replacing an existing file item. |
| `maxFiles` | `number` | - | Maximum number of files allowed in the queue. |
| `maxFileSize` | `number` | - | Maximum size of an individual file in bytes. |
| `maxTotalSize` | `number` | - | Maximum combined size of all files in bytes. |
| `autoUpload` | `boolean` | `true` | Dispatches uploads automatically after selected files finish reading. |
| `action` | `string` | - | Target endpoint URL for the default XHR transport. |
| `method` | `string` | `'post'` | HTTP method for the default transport. |
| `name` | `string \| ((file: UploadFileItem) => string)` | `'file'` | Form field name or per-file field name resolver. |
| `headers` | `UploadHeaders` | - | Request headers map or per-file sync/async resolver. |
| `data` | `UploadData` | - | Extra form payload fields or per-file sync/async resolver. |
| `withCredentials` | `boolean` | `false` | Sends cross-origin cookies/credentials with the default XHR request. |
| `isSuccessResponse` | `(xhr: XMLHttpRequest, file: UploadFileItem) => boolean` | - | Custom predicate deciding whether an XHR response succeeded. |
| `customRequest` | `UploadCustomRequest` | - | Custom upload transport returning an optional `{ abort }` handle and reporting progress/completion via options callbacks. |
| `resolveType` | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` | Local file resolution mode. |
| `createThumbnailUrl` | `UploadCreateThumbnailUrl` | - | Custom sync or async thumbnail URL generator. |
| `listType` | `'text' \| 'picture' \| 'picture-card'` | `'text'` | Visual file list layout. |
| `imageFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | Object-fit mode for thumbnail images. |
| `triggerPosition` | `'before' \| 'after'` | `'after'` | Places the upload trigger before or after the file list. |
| `initialTriggerInteractive` | `boolean` | `false` | Marks the trigger interactive during initial render. |
| `requestChoose` | `(chooseFile: () => Promise<void>, event: Event) => void \| Promise<void>` | - | Intercepts trigger activation before opening the file chooser. |
| `preview` | `boolean` | `true` | Enables built-in image and video previewing. |
| `showFileList` | `boolean` | `true` | Shows or hides the file queue list. |
| `showUploadButton` | `boolean` | `true` | Shows or hides the upload trigger button. |
| `showPreviewButton` | `boolean` | `true` | Shows preview controls on file items. |
| `showRemoveButton` | `boolean` | `true` | Shows remove controls on file items. |
| `showRetryButton` | `boolean` | `true` | Shows retry controls on failed items. |
| `showCancelButton` | `boolean` | `true` | Shows cancel controls on in-flight items. |
| `showDownloadButton` | `boolean` | `false` | Shows download controls on uploaded items. |
| `beforeAdd` | `(files: File[]) => File[] \| Promise<File[]>` | - | Filters or transforms raw `File` arrays before intake. |
| `beforeRead` | `(file: File) => boolean \| File \| Promise<boolean \| File>` | - | Validates or replaces an individual `File` before reading. |
| `beforeUpload` | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | - | Validates or replaces the payload before uploading. |
| `beforeRemove` | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | - | Confirmation guard before removing an item. |
| `elevation` | `boolean \| number` | `false` | Surface shadow elevation level. |
| `ripple` | `boolean` | `true` | Enables press ripple feedback. |
| `disabled` | `boolean` | `undefined` | Disables uploading, removing and downloading. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `readOnly` | `boolean` | `undefined` | Prevents queue modifications while keeping preview and download available. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | In-place direct editing or deferred popup draft editing. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Pointer target for opening the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount container for preview and deferred editor popups. |
| `beforeCommit` | `FormBeforeFieldCommit<UploadFileItem[] \| null>` | - | Guard run before committing a deferred popup draft. |
| `clearable` | `boolean` | `false` | Enables clearing the draft inside the popup editor. |
| `emptyValue` | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `undefined` | Value or factory written when cleared. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty. |
| `placeholder` | `string` | - | Trigger placeholder text when empty in popup editing. |
| `readPretty` | `boolean` | `undefined` | Renders a read-pretty file summary. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in `readPretty` mode. |

### Render Props

Only clicks inside the DOM trigger run the default file chooser automatically; controls rendered inside a `Portal` should call `scope.chooseFile()` explicitly.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTrigger` | `(scope: { chooseFile: () => Promise<void>; dragOver: boolean; disabled: boolean; describedBy: string \| undefined }) => ReactNode` | Customizes the upload chooser and drop-zone trigger. |
| `renderItem` | `(scope: { file: UploadFileItem; index: number; remove: () => Promise<void>; retry: () => Promise<void>; abort: () => void; replace: () => Promise<void> }) => ReactNode` | Customizes each file row and its action bindings. |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | Customizes the per-item remove control. |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | Customizes the `readPretty` file summary. |

### Event Callbacks

Progress and completion callbacks carry the current queue entry's latest filename, URL and metadata.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(files: UploadFileItem[] \| null) => void` | Fired when the queue model updates. |
| `onChange` | `(files: UploadFileItem[] \| null, changed?: UploadFileItem) => void` | Fired when the queue changes, optionally receiving the changed item. |
| `onRead` | `(file: UploadFileItem) => void` | Fired once a selected file finishes reading and thumbnail preparation. |
| `onProgress` | `(file: UploadFileItem, event: UploadProgressEvent) => void` | Fired on upload progress updates. |
| `onSuccess` | `(file: UploadFileItem) => void` | Fired when a file finishes uploading successfully. |
| `onError` | `(file: UploadFileItem) => void` | Fired when a file upload fails. |
| `onRejected` | `(files: UploadRejectedFile[]) => void` | Reports rejected files and their `UploadRejectedReason`. |
| `onExceed` | `(files: File[], current: UploadFileItem[]) => void` | Reports excess files blocked by `maxFiles`. |
| `onRemove` | `(file: UploadFileItem) => void` | Fired after an item is removed from the queue. |
| `onReplace` | `(file: UploadFileItem, previous: UploadFileItem) => void` | Fired when an item is replaced with a new file. |
| `onPreview` | `(file: UploadFileItem, event: UploadPreviewEvent) => void` | Fired when previewing an item; call `event.preventDefault()` to handle previewing yourself. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### Instance Methods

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
