import { zhCN } from "@maple-design/ui-react/locale";

export default function InputTagMaxVisible() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpInputTag
        aria-label="最多展示三个标签"
        placeholder="请输入"
        defaultValue={["华东", "华西", "华南", "华北"]}
        maxTagCount={3}
        tagNowrap
        clearable
      />
    </MpLocaleProvider>
  );
}
