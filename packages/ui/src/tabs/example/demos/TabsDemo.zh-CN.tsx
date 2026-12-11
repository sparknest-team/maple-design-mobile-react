export default function DeliveryTabs() {
  return <MpTabs tabListAriaLabel="配送进度" activationMode="manual" lazyLoad>
    <MpTabPane name="order" title="订单">订单已确认</MpTabPane>
    <MpTabPane name="tracking" title="物流">包裹已发出</MpTabPane>
  </MpTabs>;
}
