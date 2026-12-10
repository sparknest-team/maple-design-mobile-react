## Basic examples

### Basic Usage

Repeated `finish` calls deduplicate, and `start` or `error` cancels obsolete tasks; completion unmounts the service and the next call remounts it. `setDefaultOptions` replaces the full configuration, `resetDefaultOptions` clears all configured options, and SSR calls create no DOM or timers. When importing the imperative service on demand, also import `@maple-design/ui-react/loading-bar/style` (or the full stylesheet `@maple-design/ui-react/style`); the loading bar grows from the document's inline start without altering progress or completion when direction changes.

<demo src="../example/demos/LoadingBarDemo.en-US.tsx"></demo>
