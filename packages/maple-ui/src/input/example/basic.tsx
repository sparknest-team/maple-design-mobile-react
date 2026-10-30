import { useState } from "react";
import { Input } from "../index";
export default function BasicInputDemo() {
  const [value, setValue] = useState<string | null>("Hello React");
  return (
    <div className="input-grid">
      <div>
        <label htmlFor="controlled-name">受控输入</label>
        <Input
          id="controlled-name"
          value={value}
          onChange={setValue}
          clearable
          placeholder="姓名"
          prefix={<span aria-hidden="true">＠</span>}
        />
        <output className="input-note" data-testid="input-value">
          当前值：{value === null ? "null" : JSON.stringify(value)}
        </output>
      </div>
      <div>
        <label htmlFor="uncontrolled-name">非受控输入</label>
        <Input
          id="uncontrolled-name"
          defaultValue="可以直接编辑"
          clearable
          placeholder="备注"
        />
        <p className="input-note">defaultValue 只在初始化时读取。</p>
      </div>
    </div>
  );
}
