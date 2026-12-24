A panel floating at the bottom of the page, often used to provide additional functionality or information, allowing users to freely drag up and down through content.

## Basic examples

### Basic Usage

The demo is confined to a 400px container using `popupContainer={false}` and a local fixed-position containing block, so it does not cover the documentation. Application panels still default to the window bottom. Custom anchors are 80, 180 and 320px; the header-only example lets content scroll without resizing the panel.

Native `id`, `aria-*`, `className`, `style` and event listeners apply to the actual panel root. Internal transforms merge with business styles.

<demo src="../example/demos/PanelAnchors.en-US.tsx"></demo>
