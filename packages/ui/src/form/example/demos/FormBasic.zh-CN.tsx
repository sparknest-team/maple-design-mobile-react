import { useMemo, useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

type BasicFormModel = {
  username: string;
  password: string;
  email: string;
  department: string;
  group: string[];
  gender: number | null;
  like: (string | number | boolean)[];
  score: number | null;
  license: boolean;
  count: number | null | undefined;
  range: number | [] | [number, number] | null | undefined;
  files: UploadFileItem[];
};

const initialModel = (): BasicFormModel => ({
  username: "",
  password: "",
  email: "",
  department: "",
  group: [],
  gender: null,
  like: [],
  score: 0,
  license: false,
  count: 0,
  range: 0,
  files: [],
});

export default function FormBasic() {
  const [formData, setFormData] = useState<BasicFormModel>(initialModel);

  const suggestions = useMemo(
    () =>
      ["@qq.com", "@163.com", "@gmail.com"].map((suffix) => {
        const [prefix = ""] = formData.email.split("@");
        return { label: prefix + suffix, value: prefix + suffix };
      }),
    [formData.email],
  );

  return (
    <MpForm
      model={formData}
      onModelChange={(next) => setFormData(next as unknown as BasicFormModel)}
      scrollToError="start"
      scrollToErrorOffsetY="14.4vmin"
    >
      <MpSpace direction="column" align="stretch">
        <MpFormItem field="username" rules={[(v) => Boolean(v) || "用户名不能为空"]}>
          <MpInput
            value={formData.username}
            placeholder="请输入用户名"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="password"
          rules={[
            (v) => Boolean(v) || "密码不能为空",
            (v) => String(v ?? "").length >= 8 || "密码长度不能低于8位",
          ]}
        >
          <MpInput
            value={formData.password}
            type="password"
            placeholder="请输入密码"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="email" rules={[(v) => Boolean(v) || "邮箱不能为空"]}>
          <MpAutoComplete
            value={formData.email}
            placeholder="请输入邮箱"
            options={suggestions}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, email: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" rules={[(v) => Boolean(v) || "必须选一个部门"]}>
          <MpSelect
            value={formData.department}
            placeholder="请选择部门"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))}
          >
            <MpOption value="产品部" label="产品部" />
            <MpOption value="研发部" label="研发部" />
            <MpOption value="设计部" label="设计部" />
          </MpSelect>
        </MpFormItem>
        <MpFormItem field="group" rules={[(v) => (Array.isArray(v) && v.length >= 1) || "至少选择一个组织"]}>
          <MpSelect
            value={formData.group}
            multiple
            placeholder="请选择组织"
            onValueChange={(v) =>
              setFormData((prev) => ({
                ...prev,
                group: Array.isArray(v) ? v.map(String) : [],
              }))
            }
          >
            <MpOption value="产品组" label="产品组" />
            <MpOption value="研发组" label="研发组" />
            <MpOption value="设计组" label="设计组" />
          </MpSelect>
        </MpFormItem>
        <MpFormItem field="gender" rules={[(v) => Boolean(v) || "必须选择一个性别"]}>
          <MpRadioGroup
            aria-label="性别"
            value={formData.gender}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, gender: typeof v === "number" ? v : null }))}
          >
            <MpRadio value={1}>男</MpRadio>
            <MpRadio value={2}>女</MpRadio>
          </MpRadioGroup>
        </MpFormItem>
        <MpFormItem field="like" rules={[(v) => (Array.isArray(v) && v.length > 0) || "至少选择一个爱好"]}>
          <MpCheckboxGroup
            aria-label="爱好"
            value={formData.like}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, like: v ?? [] }))}
          >
            <MpCheckbox value={1}>阅读</MpCheckbox>
            <MpCheckbox value={2}>运动</MpCheckbox>
            <MpCheckbox value={3}>音乐</MpCheckbox>
          </MpCheckboxGroup>
        </MpFormItem>
        <MpFormItem field="score" rules={[(v) => Number(v ?? 0) >= 3 || "必须大于2"]}>
          <MpRate
            aria-label="评分"
            value={formData.score}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, score: v }))}
          />
        </MpFormItem>
        <MpFormItem field="license" rules={[(v) => Boolean(v) || "您必须开启"]}>
          <MpSwitch
            aria-label="协议确认"
            value={formData.license}
            variant="tonal"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, license: v === true }))}
          />
        </MpFormItem>
        <MpFormItem field="count" rules={[(v) => Number(v ?? 0) > 10 || "必须大于10"]}>
          <MpInputNumber
            value={formData.count}
            mode="button"
            editMode="direct"
            aria-label="数量"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, count: v }))}
          />
        </MpFormItem>
        <MpFormItem field="range" rules={[(v) => Number(v ?? 0) > 10 || "必须大于10"]}>
          <MpSlider
            aria-label="进度范围"
            value={formData.range}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, range: v }))}
          />
        </MpFormItem>
        <MpFormItem field="files" rules={[(v) => (Array.isArray(v) && v.length >= 1) || "至少上传一张图片"]}>
          <MpUpload
            autoUpload={false}
            value={formData.files}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, files: v }))}
          />
        </MpFormItem>
        <MpSpace>
          <MpButton status="primary" htmlType="submit">提交</MpButton>
          <MpButton htmlType="reset">重置</MpButton>
        </MpSpace>
      </MpSpace>
    </MpForm>
  );
}
