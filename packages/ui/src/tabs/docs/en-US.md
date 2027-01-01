# Delivery progress

[API reference](./api.en-US.md)

In horizontal layouts, arrow keys, panel swipes, and overflow controls follow the reading direction. A tab list inside a portal uses the direction from LocaleProvider when its DOM ancestors have no explicit direction.

```tsx
export default function DeliveryTabs() {
  return <MpTabs tabListAriaLabel="Delivery progress" activationMode="manual" lazyLoad>
    <MpTabPane name="order" title="Order">Order confirmed</MpTabPane>
    <MpTabPane name="tracking" title="Tracking">Parcel dispatched</MpTabPane>
  </MpTabs>;
}
```

## Editable tabs and panel lifecycle

Add a tab, then press Delete on its label to request closing. Controls portaled outside the tab list retain their own events and focus. `lazyLoad` delays the first mount. `destroyOnHide` unmounts panel content on departure. [Open the bilingual examples](#components/tabs)

See the [complete example index](examples.en-US.md).

`TabsItems` accepts `onTouchStart`, `onTouchEnd`, and `onTouchCancel`. Call `preventDefault()` from the start or end handler to cancel this panel switch. For async switch interception (such as unsaved-form checks or confirmation prompts), pass `beforeChange(name, previousName)`: pending Promises set `aria-busy` and deduplicate same-target clicks, while returning `false` or rejecting aborts the switch without firing `onChange`.
