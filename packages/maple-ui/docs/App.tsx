import { useEffect, useState } from "react";
import InputPage from "./InputPage";
import {
  Button,
  ButtonGroup,
  componentSizes,
  type ButtonVariant,
  type LoadingType,
} from "../src";
import BasicDemo from "../src/button/example/basic";

export default function Docs() {
  const [page, setPage] = useState(() =>
    window.location.hash.startsWith("#input") ? "input" : "button",
  );
  useEffect(() => {
    const update = () => {
      if (window.location.hash.startsWith("#input")) setPage("input");
      else if (window.location.hash === "#button") setPage("button");
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const [dark, setDark] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [count, setCount] = useState(0);
  const [tab, setTab] = useState("examples");
  const [groupDisabled, setGroupDisabled] = useState(false);
  function toggleTheme() {
    document.documentElement.setAttribute(
      "maple-theme",
      dark ? "light" : "dark",
    );
    setDark(!dark);
  }
  function toggleDirection() {
    document.documentElement.dir = rtl ? "ltr" : "rtl";
    setRtl(!rtl);
  }
  return (
    <>
      <header>
        <a className="brand" href="#button">
          <span className="brand-mark">maple</span>
          <strong>
            Maple Design Mobile <small>React</small>
          </strong>
        </a>
        <nav>
          <select
            aria-label="组件导航"
            value={page}
            onChange={(event) => {
              setPage(event.target.value);
              window.location.hash = event.target.value;
            }}
          >
            <option value="button">Button</option>
            <option value="input">Input</option>
          </select>
          <span className="version">0.1.0-alpha.0</span>
          <button onClick={toggleDirection}>{rtl ? "LTR" : "RTL"}</button>
          <button onClick={toggleTheme}>{dark ? "浅色" : "深色"}</button>
          <a href="https://github.com/loca-spirit/maple-design-mobile-react">
            GitHub ↗
          </a>
        </nav>
      </header>
      <div className="layout">
        <aside>
          <p className="nav-label">开发指南</p>
          <a
            href="#start"
            onClick={() => {
              setPage("button");
              setTab("api");
            }}
          >
            快速开始
          </a>
          <p className="nav-label">
            基础组件 <span>02</span>
          </p>
          <a
            className={page === "button" ? "active" : ""}
            href="#button"
            onClick={() => setPage("button")}
          >
            Button 按钮 <span>React</span>
          </a>
          <a
            className={page === "input" ? "active" : ""}
            href="#input"
            onClick={() => setPage("input")}
          >
            Input 输入框 <span>React</span>
          </a>
          <p className="aside-note">
            与 Vue 版本共享设计语言、主题变量和组件行为。
          </p>
        </aside>
        {page === "input" ? (
          <InputPage />
        ) : (
          <main id="button">
            <div className="eyebrow">COMPONENTS / GENERAL</div>
            <h1>
              Button <span>按钮</span>
            </h1>
            <p className="lead">
              触发一个操作。支持八种语义色、四种外观、五档尺寸，以及按钮组、加载和链接状态。
            </p>
            <div className="tabs">
              <button
                className={tab === "examples" ? "selected" : ""}
                onClick={() => setTab("examples")}
              >
                组件示例
              </button>
              <button
                className={tab === "api" ? "selected" : ""}
                onClick={() => {
                  setPage("button");
                  setTab("api");
                }}
              >
                API 与接入
              </button>
            </div>
            {tab === "examples" ? (
              <>
                <section id="basic">
                  <h2>基础用法</h2>
                  <p>保持与 Vue 版本一致的语义色和平台尺寸。</p>
                  <div className="demo">
                    <BasicDemo />
                  </div>
                  <details>
                    <summary>查看代码</summary>
                    <pre>{`import { Button } from '@maple-design/react'
import '@maple-design/react/style.css'

<Button status="primary">主要操作</Button>`}</pre>
                  </details>
                </section>
                <section id="appearance">
                  <h2>外观与尺寸</h2>
                  <div className="controls">
                    <label>
                      外观{" "}
                      <select
                        value={variant}
                        onChange={(e) =>
                          setVariant(e.target.value as ButtonVariant)
                        }
                      >
                        {["default", "text", "outline", "tonal"].map((v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="demo demo-row">
                    {componentSizes.map((size) => (
                      <Button
                        status="primary"
                        variant={variant}
                        size={size}
                        key={size}
                      >
                        {size.toUpperCase()}
                      </Button>
                    ))}
                  </div>
                </section>
                <section id="events">
                  <h2>事件、图标与禁用</h2>
                  <div className="demo demo-row">
                    <Button
                      status="primary"
                      icon={<span aria-hidden="true">＋</span>}
                      onClick={() => setCount(count + 1)}
                    >
                      点击计数 {count}
                    </Button>
                    <Button disabled>禁用按钮</Button>
                    <Button
                      component="a"
                      href="#start"
                      onClick={() => {
                        setPage("button");
                        setTab("api");
                      }}
                      variant="outline"
                    >
                      链接按钮
                    </Button>
                    <Button component="a" href="#blocked" disabled>
                      禁用链接
                    </Button>
                    <Button
                      round
                      icon={<span aria-hidden="true">＋</span>}
                      aria-label="添加"
                    />
                  </div>
                </section>
                <section id="loading">
                  <h2>加载状态</h2>
                  <div className="demo demo-row">
                    {(["default", "fill", "line"] as const).map((mode) => (
                      <Button
                        key={mode}
                        status="primary"
                        loading
                        loadingMode={mode}
                      >
                        {mode}
                      </Button>
                    ))}
                  </div>
                  <div className="demo demo-row">
                    {(
                      [
                        "circle",
                        "wave",
                        "cube",
                        "rect",
                        "disappear",
                      ] as LoadingType[]
                    ).map((type) => (
                      <Button
                        key={type}
                        loading
                        loadingType={type}
                        variant="tonal"
                        status="primary"
                      >
                        {type}
                      </Button>
                    ))}
                  </div>
                </section>
                <section id="group">
                  <h2>按钮组</h2>
                  <p>组内共享状态和尺寸；子按钮可以显式覆盖。</p>
                  <div className="controls">
                    <label>
                      <input
                        type="checkbox"
                        checked={groupDisabled}
                        onChange={(e) => setGroupDisabled(e.target.checked)}
                      />{" "}
                      禁用按钮组
                    </label>
                  </div>
                  <div className="demo demo-row">
                    <ButtonGroup
                      status="primary"
                      variant="outline"
                      disabled={groupDisabled}
                      aria-label="操作"
                    >
                      <Button>上一项</Button>
                      <Button>当前项</Button>
                      <Button disabled={false}>始终可用</Button>
                    </ButtonGroup>
                  </div>
                </section>
              </>
            ) : (
              <section id="start">
                <h2>快速开始</h2>
                <p>
                  需要 React 18.3.1 或 React 19。当前为 Button 与 Input 系列的
                  alpha 版本。
                </p>
                <pre>pnpm add @maple-design/react</pre>
                <p>
                  尚未发布 npm；当前请在 packages/maple-ui 执行 pnpm
                  pack，再安装生成的 tgz。
                </p>
                <pre>{`import { Button, ButtonGroup } from '@maple-design/react'
import '@maple-design/react/style.css'

<Button status="primary" onClick={() => console.log('click')}>保存</Button>`}</pre>
                <h2>React 对应规则</h2>
                <table>
                  <thead>
                    <tr>
                      <th>能力</th>
                      <th>React 写法</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>默认插槽 / 图标插槽</td>
                      <td>children / icon</td>
                    </tr>
                    <tr>
                      <td>事件</td>
                      <td>onClick / onTouchStart</td>
                    </tr>
                    <tr>
                      <td>根元素</td>
                      <td>component="button" 或 "a"</td>
                    </tr>
                    <tr>
                      <td>原生元素引用</td>
                      <td>ref</td>
                    </tr>
                    <tr>
                      <td>外观 / 状态 / 尺寸</td>
                      <td>variant / status / size</td>
                    </tr>
                  </tbody>
                </table>
                <h2>支持的属性</h2>
                <p>
                  htmlType、round、block、loading、loadingType、loadingMode、loadingSize、loadingColor、disabled、ripple、focusable、autofocus、textColor、color、elevation、stacked，以及对应根元素的原生属性。
                </p>
              </section>
            )}
            <footer>
              Maple Design Mobile · React · 与 Vue 版本保持设计一致
            </footer>
          </main>
        )}
        <div className="toc">
          {page === "input" ? (
            <>
              <p>本页内容</p>
              <a href="#input-basic">基础用法</a>
              <a href="#input-appearance">外观与尺寸</a>
              <a href="#input-password">密码与原生属性</a>
              <a href="#input-group">输入框组合</a>
              <a href="#input-rules">长度规则</a>
              <a href="#input-events">提交与重置</a>
              <a href="#input-api">React API</a>
            </>
          ) : (
            <>
              <p>本页内容</p>
              <a href="#button">Button 按钮</a>
              <a href="#basic" onClick={() => setTab("examples")}>
                基础用法
              </a>
              <a href="#appearance" onClick={() => setTab("examples")}>
                外观与尺寸
              </a>
              <a href="#events" onClick={() => setTab("examples")}>
                事件与禁用
              </a>
              <a href="#loading" onClick={() => setTab("examples")}>
                加载状态
              </a>
              <a href="#group" onClick={() => setTab("examples")}>
                按钮组
              </a>
            </>
          )}
        </div>
      </div>
    </>
  );
}
