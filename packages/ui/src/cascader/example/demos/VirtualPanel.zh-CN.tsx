import { useState } from "react";
import type { CascaderOption, CascaderModel, CascaderLoader } from "@maple-design/ui-react/cascader";

const options: CascaderOption[] = [
  { value: "lazy", label: "待加载库区", isLeaf: false },
  ...Array.from({ length: 59 }, (_, index) => ({
    value: index + 1,
    label: "库区 " + (index + 1),
    disabled: index === 57,
    isLeaf: true,
  })),
];

const loadMore: CascaderLoader = (_, done) => {
  done([{ value: "new", label: "新库区", isLeaf: true }]);
};

export default function VirtualPanel() {
  const [selection, setSelection] = useState<CascaderModel>();
  const [multiple, setMultiple] = useState(false);
  const [pathMode, setPathMode] = useState(false);
  const [empty, setEmpty] = useState(false);
  function clear() {
    setSelection(multiple ? [] : undefined);
  }

  return <div style={{ display: "grid", gap: 12 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <MpCheckbox checked={multiple} onValueChange={next => {
        setMultiple(next === true);
        setSelection(next === true ? [] : undefined);
      }}>多选</MpCheckbox>
      <MpCheckbox checked={pathMode} onValueChange={next => {
        setPathMode(next === true);
        clear();
      }}>保存完整路径</MpCheckbox>
      <MpCheckbox checked={empty} onValueChange={next => setEmpty(next === true)}>显示空状态</MpCheckbox>
      <MpButton onClick={clear}>清空选择</MpButton>
    </div>
    <MpCascaderPanel role="group" aria-label="库区选择面板" options={empty ? [] : options} multiple={multiple}
      pathMode={pathMode} value={selection} onValueChange={setSelection} loadMore={loadMore}
      virtualListProps={{ height: 120, estimatedSize: 40, buffer: 0, fixedSize: true }}
      empty={<p>暂无库区</p>} />
    <p>已选值 <output aria-label="已选值">{JSON.stringify(selection ?? null)}</output></p>
  </div>;
}
