import { useState } from "react";
import type { CascaderOption, CascaderModel, CascaderLoader } from "@maple-design/ui-react/cascader";

const options: CascaderOption[] = [
  { value: "lazy", label: "On-demand zone", isLeaf: false },
  ...Array.from({ length: 59 }, (_, index) => ({
    value: index + 1,
    label: "Zone " + (index + 1),
    disabled: index === 57,
    isLeaf: true,
  })),
];

const loadMore: CascaderLoader = (_, done) => {
  done([{ value: "new", label: "New zone", isLeaf: true }]);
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
      }}>Multiple selection</MpCheckbox>
      <MpCheckbox checked={pathMode} onValueChange={next => {
        setPathMode(next === true);
        clear();
      }}>Save the full path</MpCheckbox>
      <MpCheckbox checked={empty} onValueChange={next => setEmpty(next === true)}>Show empty state</MpCheckbox>
      <MpButton onClick={clear}>Clear selection</MpButton>
    </div>
    <MpCascaderPanel role="group" aria-label="Zone selection panel" options={empty ? [] : options} multiple={multiple}
      pathMode={pathMode} value={selection} onValueChange={setSelection} loadMore={loadMore}
      virtualListProps={{ height: 120, estimatedSize: 40, buffer: 0, fixedSize: true }}
      empty={<p>No zones</p>} />
    <p>Selected model <output aria-label="Selected model">{JSON.stringify(selection ?? null)}</output></p>
  </div>;
}
