import { useState } from "react";

const allStops = Array.from({length: 200}, (_, index) => "站点 " + (index + 1));

export default function DeliveryStops() {
  const [stops, setStops] = useState<string[]>(["河口"]);
  return <section>
    <MpSelect multiple aria-label="配送站点" value={stops}
      header="选择站点后，点已选数量可查看或移除站点。"
      renderEmpty={() => "没有匹配的配送站点"} onValueChange={value => {
      if (Array.isArray(value)) setStops(value.filter((stop): stop is string => typeof stop === "string"));
    }}>
      <MpSelect.OptGroup label="沿海线路" renderLabel={() => <strong>沿海线路 · 2 站</strong>}>
        <MpSelect.Option value="河口">河口</MpSelect.Option>
        <MpSelect.Option value="港湾" icon={<span aria-hidden="true">⚓</span>} suffix={<small>轮渡</small>}>港湾</MpSelect.Option>
      </MpSelect.OptGroup>
    </MpSelect>
    <output aria-label="已确认站点">{stops.join(" · ")}</output>
    <MpSelect editMode="direct" filterable openTriggerTarget="icon"
      renderArrowIcon={({ menuOpen }) => <span aria-hidden="true">{menuOpen ? "▴" : "▾"}</span>}
      renderSearchIcon={() => <span aria-hidden="true">⌕</span>}
      renderClearIcon={({ buttonProps }) => <button {...buttonProps} aria-label="清空配送站点">×</button>} aria-label="搜索 200 个站点" placeholder="搜索 200 个站点"
      options={allStops} defaultValue={allStops[199]} virtualListProps={{height: 160, estimatedSize: 36, buffer: 2}}/>
  </section>;
}
