`@maple-design/ui-react/form` accepts [Zod](https://zod.dev/) schemas directly in `FormItem` (and `Form`) `rules`, running both synchronous and asynchronous refinements via `safeParseAsync` without adapter boilerplate.

## Install Zod

To keep the core component bundle lean, `zod` is not bundled—install it directly in your application:

```sh
# pnpm
pnpm add zod

# npm
npm install zod

# yarn
yarn add zod
```

## Basic usage

Pass a single `ZodType` schema or an array mixing Zod schemas and custom validator functions to `FormItem`'s `rules` prop. When validation fails, the schema's first issue message is surfaced automatically in the field feedback area:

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
        console.log("Validation result:", valid);
      }}
    >
      <Space direction="column" size="lg">
        <FormItem field="name" label="Name" rules={z.string().min(1, "Name is required")}>
          <Input
            placeholder="Enter your name"
            value={user.name}
            onValueChange={(name) => setUser((prev) => ({ ...prev, name: name ?? "" }))}
          />
        </FormItem>

        <FormItem field="email" label="Email" rules={z.string().email("Invalid email address")}>
          <Input
            placeholder="Enter your email"
            value={user.email}
            onValueChange={(email) => setUser((prev) => ({ ...prev, email: email ?? "" }))}
          />
        </FormItem>

        <FormItem
          field="password"
          label="Password"
          rules={z.string().min(6, "Password must be at least 6 characters")}
        >
          <InputPassword
            placeholder="Enter password"
            value={user.password}
            onValueChange={(password) => setUser((prev) => ({ ...prev, password: password ?? "" }))}
          />
        </FormItem>

        <FormItem
          field="repeatPassword"
          label="Confirm Password"
          rules={[
            z.string().min(6, "Confirmation must be at least 6 characters"),
            (value) => value === user.password || "Passwords do not match",
          ]}
        >
          <InputPassword
            placeholder="Re-enter password"
            value={user.repeatPassword}
            onValueChange={(repeatPassword) =>
              setUser((prev) => ({ ...prev, repeatPassword: repeatPassword ?? "" }))
            }
          />
        </FormItem>

        <Button status="primary" nativeType="submit" block>
          Submit
        </Button>
      </Space>
    </Form>
  );
}
```

## Interaction with `emptyValues`

`emptyValues` on `Form` / `FormItem` governs built-in `required` checks and reading-mode `emptyText` placeholders; **Zod schemas and custom validator functions always receive the raw model value**. For example, if an API sentinel `-1` is listed in `emptyValues={[null, undefined, -1]}`, `z.number().positive()` still receives `-1` and rejects it—model optional sentinels explicitly in your schema. See [Empty values and reading placeholders](/en-US/guide/empty-values/) for details.
