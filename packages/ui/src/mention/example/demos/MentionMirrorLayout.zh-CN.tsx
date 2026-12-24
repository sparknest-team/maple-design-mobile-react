import { Activity, useState } from "react";

export default function MentionMirrorLayout() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [searches, setSearches] = useState(0);
  const [value, setValue] = useState<string | null>(
    "第一行\n第二行\n第三行\n@al",
  );

  return (
    <div>
      <MpSpace wrap>
        <MpButton htmlType="button" onClick={() => setActive((prev) => !prev)}>
          切换 Activity
        </MpButton>
        <MpButton htmlType="button" onClick={() => setMounted((prev) => !prev)}>
          卸载／挂载
        </MpButton>
        <MpButton
          htmlType="button"
          onClick={() => setDisabled((prev) => !prev)}
        >
          切换禁用
        </MpButton>
      </MpSpace>
      <p>
        搜索通知：{searches}。在文本域滚动后输入
        @al，停用再激活，继续输入检查镜像定位。
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpMention
            value={value}
            onValueChange={setValue}
            type="textarea"
            disabled={disabled}
            options={["alice", "alex"]}
            aria-label="镜像定位测试输入"
            onSearch={() => setSearches((prev) => prev + 1)}
          />
        </Activity>
      )}
    </div>
  );
}
