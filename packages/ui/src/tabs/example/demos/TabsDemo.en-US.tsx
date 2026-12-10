export default function DeliveryTabs() {
  return <MpTabs tabListAriaLabel="Delivery progress" activationMode="manual" lazyLoad>
    <MpTabPane name="order" title="Order">Order confirmed</MpTabPane>
    <MpTabPane name="tracking" title="Tracking">Parcel dispatched</MpTabPane>
  </MpTabs>;
}
