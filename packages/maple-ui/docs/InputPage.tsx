import { useState } from "react";
import {
  Input,
  InputPassword,
  InputGroup,
  InputGroupLabel,
  Button,
  componentSizes,
  inputVariants,
  type InputVariant,
} from "../src";
import BasicInputDemo from "../src/input/example/basic";
export default function InputPage() {
  const [variant, setVariant] = useState<InputVariant>("outline");
  const [hint, setHint] = useState(true),
    [disabled, setDisabled] = useState(false),
    [loading, setLoading] = useState(false);
  const [groupDisabled, setGroupDisabled] = useState(false);
  const [commit, setCommit] = useState("尚未提交");
  return (
    <main id="input">
      <div className="eyebrow">COMPONENTS / DATA ENTRY</div>
      <h1>
        Input <span>输入框</span>
      </h1>
      <p className="lead">
        第二批 React
        组件。受控输入、密码切换、输入框组合、字数限制与输入法组合输入。
      </p>
      <section id="input-basic">
        <h2>基础用法</h2>
        <p>输入、清空并观察受控值；清空后焦点保留在输入框。</p>
        <div className="demo">
          <BasicInputDemo />
        </div>
        <details>
          <summary>查看 React 代码</summary>
          <pre>{`const [value, setValue] = useState('Hello React')\n<Input value={value} onChange={setValue} clearable placeholder="姓名" />`}</pre>
        </details>
      </section>
      <section id="input-appearance">
        <h2>外观与尺寸</h2>
        <div className="controls input-controls">
          <label>
            输入外观{" "}
            <select
              value={variant}
              onChange={(e) => setVariant(e.target.value as InputVariant)}
            >
              {inputVariants.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            <input
              type="checkbox"
              checked={hint}
              onChange={(e) => setHint(e.target.checked)}
            />
            浮动提示
          </label>
          <label>
            <input
              type="checkbox"
              checked={disabled}
              onChange={(e) => setDisabled(e.target.checked)}
            />
            禁用输入
          </label>
          <label>
            <input
              type="checkbox"
              checked={loading}
              onChange={(e) => setLoading(e.target.checked)}
            />
            加载指示
          </label>
        </div>
        <div className="demo input-stack">
          {componentSizes.map((size) => (
            <div className="input-size-row" key={size}>
              <span>{size.toUpperCase()}</span>
              <Input
                aria-label={`输入尺寸 ${size.toUpperCase()}`}
                size={size}
                variant={variant}
                disabled={disabled}
                loading={loading}
                loadingMode={size === "lg" ? "line" : "default"}
                hint={hint}
                placeholder={`输入内容 · ${size}`}
                clearable
              />
            </div>
          ))}
        </div>
      </section>
      <section id="input-password">
        <h2>密码与原生属性</h2>
        <div className="demo input-grid">
          <InputPassword
            aria-label="登录密码"
            placeholder="登录密码"
            defaultValue="hello-react"
            clearable
            autoComplete="current-password"
          />
          <Input
            aria-label="只读内容"
            defaultValue="只读内容可以选择和复制"
            readOnly
            clearable
            placeholder="只读内容"
          />
        </div>
      </section>
      <section id="input-group">
        <h2>输入框组合</h2>
        <div className="controls">
          <label>
            <input
              type="checkbox"
              checked={groupDisabled}
              onChange={(e) => setGroupDisabled(e.target.checked)}
            />
            禁用整组
          </label>
        </div>
        <div className="demo input-stack">
          <InputGroup
            variant="outline"
            disabled={groupDisabled}
            aria-label="网址组合"
          >
            <InputGroupLabel>https://</InputGroupLabel>
            <Input
              aria-label="网站域名"
              placeholder="域名"
              defaultValue="example"
            />
            <InputGroupLabel>.com</InputGroupLabel>
          </InputGroup>
          <InputGroup
            disabled={groupDisabled}
            size="lg"
            aria-label="覆盖组配置"
          >
            <Input placeholder="继承组状态" aria-label="继承组状态" />
            <Input
              disabled={false}
              placeholder="始终可编辑"
              aria-label="始终可编辑"
            />
          </InputGroup>
        </div>
      </section>
      <section id="input-rules">
        <h2>数字、Unicode 与长度规则</h2>
        <div className="demo input-stack">
          <Input
            type="number"
            aria-label="数字输入"
            placeholder="保留负号和一个小数点"
            defaultValue="-12.3"
            clearable
          />
          <Input
            aria-label="三个字符"
            placeholder="最多三个字符，试试输入中文或 emoji"
            maxLength={3}
            wordLength={(text) => Array.from(text).length}
            wordSlice={(text, limit) =>
              Array.from(text).slice(0, limit).join("")
            }
            showWordLimit
            clearable
          />
          <Input
            aria-label="超限提示"
            placeholder="超过八个字符仅标记错误，不截断"
            maxLength={{ length: 8, errorOnly: true }}
            showWordLimit
            clearable
          />
        </div>
      </section>
      <section id="input-events">
        <h2>提交与原生表单重置</h2>
        <p>
          onChange 更新输入值；Enter 或失焦触发
          onCommit。输入法组合输入结束后再发布值。
        </p>
        <form className="demo input-stack" onSubmit={(e) => e.preventDefault()}>
          <Input
            name="note"
            aria-label="提交备注"
            placeholder="输入备注，按 Enter 或点击外部提交"
            defaultValue="初始备注"
            modelModifiers={{ trim: true }}
            clearable
            onCommit={(next) => setCommit(`已提交：${JSON.stringify(next)}`)}
          />
          <div className="demo-row">
            <Button htmlType="reset">重置原生表单</Button>
            <output aria-live="polite">{commit}</output>
          </div>
        </form>
      </section>
      <section id="input-api">
        <h2>React API</h2>
        <pre>{`import { Input, InputPassword, InputGroup } from '@maple-design/react'\nimport '@maple-design/react/style.css'\n\n<Input value={value} onChange={setValue} />`}</pre>
        <table>
          <thead>
            <tr>
              <th>能力</th>
              <th>React 写法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>模型与初始值</td>
              <td>value / defaultValue / onChange(value, event)</td>
            </tr>
            <tr>
              <td>失焦或 Enter 提交</td>
              <td>onCommit(value, event) / onPressEnter(event)</td>
            </tr>
            <tr>
              <td>插槽与引用</td>
              <td>prefix / suffix / ref 指向原生 input</td>
            </tr>
            <tr>
              <td>只读与原生属性</td>
              <td>readOnly / autoFocus / aria-label / inputAttrs</td>
            </tr>
            <tr>
              <td>清空与计数</td>
              <td>
                clearable / emptyValue / maxLength / wordLength / wordSlice
              </td>
            </tr>
            <tr>
              <td>密码可见性</td>
              <td>visibility / defaultVisibility / onVisibilityChange</td>
            </tr>
          </tbody>
        </table>
        <p>
          本批完成直接输入模式。Form 上下文、异步校验、readPretty
          和弹窗编辑尚未接入。
        </p>
      </section>
      <footer>maple React · Input family · alpha</footer>
    </main>
  );
}
