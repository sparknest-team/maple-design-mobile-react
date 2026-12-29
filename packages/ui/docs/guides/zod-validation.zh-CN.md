`@maple-design/ui-react/form` 原生支持将 [Zod](https://zod.dev/) Schema 直接传入 `FormItem`（或 `Form`）的 `rules` 属性，通过 `safeParseAsync` 自动完成同步与异步类型校验，无需编写胶水转换层。

## 安装 Zod

为保持核心组件包体积精简，`zod` 作为可选外部依赖由业务工程按需安装：

```sh
# pnpm
pnpm add zod

# npm
npm install zod

# yarn
yarn add zod
```

## 基本用法

`FormItem` 的 `rules` 属性支持传入单个 `ZodType` Schema，也可以将 Zod Schema 与自定义校验函数混合放入数组。校验未通过时，自动提取 Schema 中声明的错误提示文案展示在字段下方：

```tsx
import { useState } from "react";
import { z } from "zod";
import { Button } from "@maple-design/ui-react/button";
import { Form, FormItem } from "@maple-design/ui-react/form";
import { Input, InputPassword } from "@maple-design/ui-react/input";
import { Space } from "@maple-design/ui-react/space";
import "@maple-design/ui-react/button/style";
import "@maple-design/ui-react/form/style";
import "@maple-design/ui-react/input/style";
import "@maple-design/ui-react/space/style";

export default function AccountRegistrationForm() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  return (
    <Form
      value={user}
      onSubmit={(valid) => {
        console.log("表单校验结果：", valid);
      }}
    >
      <Space direction="column" size="lg">
        <FormItem field="name" label="名称" rules={z.string().min(1, "名称不能为空")}>
          <Input
            placeholder="请输入名称"
            value={user.name}
            onValueChange={(name) => setUser((prev) => ({ ...prev, name: name ?? "" }))}
          />
        </FormItem>

        <FormItem field="email" label="邮箱" rules={z.string().email("邮箱格式有误")}>
          <Input
            placeholder="请输入邮箱"
            value={user.email}
            onValueChange={(email) => setUser((prev) => ({ ...prev, email: email ?? "" }))}
          />
        </FormItem>

        <FormItem field="password" label="密码" rules={z.string().min(6, "密码最少 6 位")}>
          <InputPassword
            placeholder="请输入密码"
            value={user.password}
            onValueChange={(password) => setUser((prev) => ({ ...prev, password: password ?? "" }))}
          />
        </FormItem>

        <FormItem
          field="repeatPassword"
          label="确认密码"
          rules={[
            z.string().min(6, "确认密码最少 6 位"),
            (value) => value === user.password || "两次输入的密码不一致",
          ]}
        >
          <InputPassword
            placeholder="请再次输入密码"
            value={user.repeatPassword}
            onValueChange={(repeatPassword) =>
              setUser((prev) => ({ ...prev, repeatPassword: repeatPassword ?? "" }))
            }
          />
        </FormItem>

        <Button status="primary" nativeType="submit" block>
          提交注册
        </Button>
      </Space>
    </Form>
  );
}
```

## 与 `emptyValues` 的配合边界

`Form` 的 `emptyValues` 仅影响内置 `required` 必填空值识别与阅读态 `emptyText` 占位展示；**Zod Schema 与自定义函数规则始终接收字段的原始模型值**。例如接口用 `-1` 代表未填写时，虽然 `emptyValues={[null, undefined, -1]}` 会将 `-1` 识别为空，但 `z.number().positive()` 仍会收到 `-1` 并报错——请在业务 Schema 中显式按实际值域建模（如 `z.number().min(0, "请选择有效项")`）。详见 [空值与阅读空文案](/zh-CN/guide/empty-values/)。
