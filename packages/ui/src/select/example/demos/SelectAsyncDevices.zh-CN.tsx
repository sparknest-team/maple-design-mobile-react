import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function SelectAsyncDevices() {
  const [editMode, setEditMode] = useState<"popup" | "direct">("popup");
  const [notice, setNotice] = useState("");
  const [value, setValue] = useState<SelectProps["value"]>([2]);
  const [options, setOptions] = useState<
    { id: number; name: string; disabled: boolean }[]
  >([]);
  const [loading, setLoading] = useState(false);
  async function load() {
    setLoading(true);
    try {
      setOptions(
        await Promise.resolve(
          Array.from({ length: 200 }, (_, index) => ({
            id: index + 1,
            name: `设备 ${index + 1}`,
            disabled: index === 3,
          })),
        ),
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <MpSpace direction="column" size={16}>
      <MpRadioGroup
        value={editMode}
        onChange={(next) =>
          setEditMode(next === "popup" ? "popup" : "direct")
        }
        editMode="direct"
        aria-label="展示方式"
      >
        <MpRadio editMode="direct" value="direct">
          inline
        </MpRadio>
        <MpRadio editMode="direct" value="popup">
          popup
        </MpRadio>
      </MpRadioGroup>
      <MpButton onClick={load}>加载设备列表</MpButton>
      <MpSelect
        value={value}
        editMode={editMode}
        options={options}
        loading={loading}
        fieldNames={{ label: "name", value: "id" }}
        virtualListProps={{ height: 180 }}
        limit={3}
        multiple
        filterable
        clearable
        placeholder="最多选择三个设备"
        onExceedLimit={() =>
          setNotice("最多选择三个设备，请先移除一个再选择。")
        }
        onChange={(next) => {
          setValue(next);
          setNotice("");
        }}
        aria-label="最多选择三个设备"
      />
      <p role="note">
        {editMode === "popup"
          ? "列表模式：勾选设备后点击“确认”提交；“取消”会丢弃草稿。"
          : "菜单模式：点选立即提交。设备 4 为停用状态，不可选择。"}
      </p>
      <p role="status" aria-live="polite">
        {notice || `已选择：${Array.isArray(value) ? value.length : 0} / 3`}
      </p>
      <p>
        已提交 ID：{JSON.stringify(value, null, 2)}。加载前显示
        ID，加载后自动回显名称。
      </p>
    </MpSpace>
  );
}
