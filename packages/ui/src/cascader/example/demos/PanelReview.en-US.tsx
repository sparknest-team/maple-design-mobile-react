import { useCallback, useState } from "react";
import type { CascaderLoader, CascaderModel, CascaderOption } from "@maple-design/ui-react/cascader";

const options: CascaderOption[] = [
  { value: "frontend", label: "Frontend", children: [
    { value: "vue", label: "Vue", isLeaf: true },
    { value: "react", label: "React", isLeaf: true },
  ] },
  { value: "backend", label: "Backend", children: [{ value: "node", label: "Node.js", isLeaf: true }] },
  { value: "lazy", label: "Load children", isLeaf: false },
];

export default function PanelReview() {
  const [value, setValue] = useState<CascaderModel>();
  const [multiple, setMultiple] = useState(false);
  const [pathMode, setPathMode] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [loads, setLoads] = useState(0);
  const loadMore = useCallback<CascaderLoader>((option, done) => {
    setLoads(count => count + 1);
    done([{ value: `${option.value}-child`, label: "Loaded child", isLeaf: true }]);
  }, []);

  return (
    <MpSpace direction="column">
      <MpSpace>
        <MpCheckbox checked={multiple} onValueChange={next => {
          setMultiple(next === true);
          setValue(next === true ? [] : undefined);
        }}>Multiple selection</MpCheckbox>
        <MpCheckbox checked={pathMode} onValueChange={next => {
          setPathMode(next === true);
          setValue(multiple ? [] : undefined);
        }}>Full path</MpCheckbox>
        <MpCheckbox checked={empty} onValueChange={next => setEmpty(next === true)}>Empty options</MpCheckbox>
        <MpButton onClick={() => setValue(multiple ? [] : undefined)}>Clear selection</MpButton>
      </MpSpace>
      <MpCascaderPanel value={value} onValueChange={setValue} multiple={multiple} pathMode={pathMode}
        options={empty ? [] : options} loadMore={loadMore} empty={<MpTag>No options</MpTag>} />
      <p role="status">Selection: {JSON.stringify(value)}; load requests: {loads}</p>
    </MpSpace>
  );
}
