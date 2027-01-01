import { useCallback, useState } from "react";
import type { CascaderModel, CascaderOption, CascaderPanelProps } from "@maple-design/ui-react/cascader";

const options: CascaderOption[] = [
  { value: "frontend", label: "前端", children: [
    { value: "vue", label: "Vue", isLeaf: true },
    { value: "react", label: "React", isLeaf: true },
  ] },
  { value: "backend", label: "后端", children: [{ value: "node", label: "Node.js", isLeaf: true }] },
  { value: "lazy", label: "异步节点", isLeaf: false },
];

export default function PanelReview() {
  const [value, setValue] = useState<CascaderModel>();
  const [multiple, setMultiple] = useState(false);
  const [pathMode, setPathMode] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [loads, setLoads] = useState(0);
  const loadMore = useCallback<NonNullable<CascaderPanelProps["loadMore"]>>((option, done) => {
    setLoads(count => count + 1);
    done([{ value: `${option.value}-child`, label: "异步子节点", isLeaf: true }]);
  }, []);

  return (
    <MpSpace direction="column">
      <MpSpace>
        <MpCheckbox checked={multiple} onChange={next => {
          setMultiple(next === true);
          setValue(next === true ? [] : undefined);
        }}>面板多选</MpCheckbox>
        <MpCheckbox checked={pathMode} onChange={next => {
          setPathMode(next === true);
          setValue(multiple ? [] : undefined);
        }}>完整路径</MpCheckbox>
        <MpCheckbox checked={empty} onChange={next => setEmpty(next === true)}>空数据</MpCheckbox>
        <MpButton onClick={() => setValue(multiple ? [] : undefined)}>清空面板选择</MpButton>
      </MpSpace>
      <MpCascaderPanel value={value} onChange={setValue} multiple={multiple} pathMode={pathMode}
        options={empty ? [] : options} loadMore={loadMore} empty={<MpTag>子面板空状态</MpTag>} />
      <p role="status">面板值：{JSON.stringify(value)}；加载回调：{loads}</p>
    </MpSpace>
  );
}
