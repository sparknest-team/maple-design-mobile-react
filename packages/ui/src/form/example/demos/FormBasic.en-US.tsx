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
        <MpFormItem field="username" rules={[(v) => Boolean(v) || "Username is required"]}>
          <MpInput
            value={formData.username}
            placeholder="Username"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="password"
          rules={[
            (v) => Boolean(v) || "Password is required",
            (v) => String(v ?? "").length >= 8 || "Password must be at least 8 characters",
          ]}
        >
          <MpInput
            value={formData.password}
            type="password"
            placeholder="Password"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="email" rules={[(v) => Boolean(v) || "Email is required"]}>
          <MpAutoComplete
            value={formData.email}
            placeholder="Email"
            options={suggestions}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, email: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" rules={[(v) => Boolean(v) || "Department is required"]}>
          <MpSelect
            value={formData.department}
            placeholder="Select department"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))}
          >
            <MpOption value="Product" label="Product" />
            <MpOption value="Engineering" label="Engineering" />
            <MpOption value="Design" label="Design" />
          </MpSelect>
        </MpFormItem>
        <MpFormItem field="group" rules={[(v) => (Array.isArray(v) && v.length >= 1) || "Select at least one group"]}>
          <MpSelect
            value={formData.group}
            multiple
            placeholder="Select groups"
            onValueChange={(v) =>
              setFormData((prev) => ({
                ...prev,
                group: Array.isArray(v) ? v.map(String) : [],
              }))
            }
          >
            <MpOption value="Product Team" label="Product Team" />
            <MpOption value="Engineering Team" label="Engineering Team" />
            <MpOption value="Design Team" label="Design Team" />
          </MpSelect>
        </MpFormItem>
        <MpFormItem field="gender" rules={[(v) => Boolean(v) || "Please select an option"]}>
          <MpRadioGroup
            aria-label="Gender"
            value={formData.gender}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, gender: typeof v === "number" ? v : null }))}
          >
            <MpRadio value={1}>Male</MpRadio>
            <MpRadio value={2}>Female</MpRadio>
          </MpRadioGroup>
        </MpFormItem>
        <MpFormItem field="like" rules={[(v) => (Array.isArray(v) && v.length > 0) || "Select at least one interest"]}>
          <MpCheckboxGroup
            aria-label="Interests"
            value={formData.like}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, like: v ?? [] }))}
          >
            <MpCheckbox value={1}>Reading</MpCheckbox>
            <MpCheckbox value={2}>Sports</MpCheckbox>
            <MpCheckbox value={3}>Music</MpCheckbox>
          </MpCheckboxGroup>
        </MpFormItem>
        <MpFormItem field="score" rules={[(v) => Number(v ?? 0) >= 3 || "Must be greater than 2"]}>
          <MpRate
            aria-label="Rating"
            value={formData.score}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, score: v }))}
          />
        </MpFormItem>
        <MpFormItem field="license" rules={[(v) => Boolean(v) || "You must enable this option"]}>
          <MpSwitch
            aria-label="License confirmation"
            value={formData.license}
            variant="tonal"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, license: v === true }))}
          />
        </MpFormItem>
        <MpFormItem field="count" rules={[(v) => Number(v ?? 0) > 10 || "Must be greater than 10"]}>
          <MpInputNumber
            value={formData.count}
            mode="button"
            editMode="direct"
            aria-label="Quantity"
            onValueChange={(v) => setFormData((prev) => ({ ...prev, count: v }))}
          />
        </MpFormItem>
        <MpFormItem field="range" rules={[(v) => Number(v ?? 0) > 10 || "Must be greater than 10"]}>
          <MpSlider
            aria-label="Range"
            value={formData.range}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, range: v }))}
          />
        </MpFormItem>
        <MpFormItem field="files" rules={[(v) => (Array.isArray(v) && v.length >= 1) || "Upload at least one file"]}>
          <MpUpload
            autoUpload={false}
            value={formData.files}
            onValueChange={(v) => setFormData((prev) => ({ ...prev, files: v }))}
          />
        </MpFormItem>
        <MpSpace>
          <MpButton status="primary" htmlType="submit">Submit</MpButton>
          <MpButton htmlType="reset">Reset</MpButton>
        </MpSpace>
      </MpSpace>
    </MpForm>
  );
}
