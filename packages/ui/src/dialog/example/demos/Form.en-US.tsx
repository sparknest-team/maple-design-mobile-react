import { useRef, useState } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";
import type { DialogBeforeClose } from "@maple-design/ui-react/dialog";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const required: FormRule = value => !!value || "This field is required";

export default function Form() {
  const form = useRef<FormInstance>(null);
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({ name: "", email: "" });
  const beforeClose: DialogBeforeClose = async ({ action }) => {
    if (action !== "confirm") return true;
    if (!form.current || await form.current.validate()) return false;
    Message.success("Form submitted successfully");
    return true;
  };
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>Dialog form</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="Dialog form" beforeClose={beforeClose}>
        <MpForm ref={form} model={values}>
          <MpForm.Item field="name" label="Name" rules={required}>
            <MpInput placeholder="Enter a name" value={values.name}
              onValueChange={name => setValues(previous => ({ ...previous, name: name ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item field="email" label="Email" rules={required}>
            <MpInput type="email" placeholder="Enter your email" value={values.email}
              onValueChange={email => setValues(previous => ({ ...previous, email: email ?? "" }))} />
          </MpForm.Item>
        </MpForm>
      </MpDialog>
    </>
  );
}
