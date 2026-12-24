Display loading progress at the top of the page. CSS motion variables control progress-bar and fade transitions; completion and cleanup wait for the visual transition.

## Basic examples

### Basic Usage

Repeated `finish` calls deduplicate, and `start` or `error` cancels obsolete tasks; completion unmounts the service and the next call remounts it. `setDefaultOptions` replaces the full configuration, `resetDefaultOptions` clears all configured options, and SSR calls create no DOM or timers.

Theme variables follow actual DOM ancestors of the service container; variables inside content do not propagate upward to service-created containers. When importing the imperative service on demand, also import `@maple-design/ui-react/loading-bar/style` (or the full stylesheet `@maple-design/ui-react/style`). The loading bar grows from the document's inline start without altering timers, progress, or completion when direction changes.

<demo src="../example/demos/LoadingBarDemo.en-US.tsx"></demo>
