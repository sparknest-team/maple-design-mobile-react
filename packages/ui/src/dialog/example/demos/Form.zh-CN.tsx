import { useRef, useState } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";
import type { DialogBeforeClose } from "@maple-design/ui-react/dialog";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const required: FormRule = value => !!value || "该字段为必填项";

export default function Form() {
  const form = useRef<FormInstance>(null);
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({ name: "", email: "" });
  const beforeClose: DialogBeforeClose = async ({ action }) => {
    if (action !== "confirm") return true;
    if (!form.current || await form.current.validate()) return false;
    Message.success("表单提交成功");
    return true;
  };
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>对话框表单</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="对话框表单" beforeClose={beforeClose}>
        <MpForm ref={form} model={values}>
          <MpForm.Item field="name" label="姓名" rules={required}>
            <MpInput placeholder="请输入姓名" value={values.name}
              onValueChange={name => setValues(previous => ({ ...previous, name: name ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item field="email" label="邮箱" rules={required}>
            <MpInput type="email" placeholder="请输入邮箱" value={values.email}
              onValueChange={email => setValues(previous => ({ ...previous, email: email ?? "" }))} />
          </MpForm.Item>
        </MpForm>
      </MpDialog>
    </>
  );
}
