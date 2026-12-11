import { useState } from "react";

export default function FindStop() {
  const [history, setHistory] = useState(["河口", "港湾"]);
  const [stop, setStop] = useState("");
  const [reading, setReading] = useState(false);
  return <MpForm readPretty emptyText="尚未选择站点">
    <label><input type="checkbox" checked={reading} onChange={event => setReading(event.target.checked)}/> 阅读模式</label>
    <MpSearch readPretty={reading ? undefined : false} renderLabel={() => <strong>搜索站点</strong>} recentSearches={history} editMode="popup" clearable
      onSearch={result => {
        setHistory(result.recentSearches);
        setStop(result.modelValue ?? "");
      }}/>
    <output aria-label="当前站点">{stop}</output>
  </MpForm>;
}
