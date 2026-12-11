import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { createRoot } from 'react-dom/client';
import * as ui from '@maple-design/ui-react';
import '@maple-design/ui-react/style.css';

const filename = 'App.tsx';
const starter = `import { useState } from 'react';
import { Button } from '@maple-design/ui-react';

export default function App() {
  const [clicks, setClicks] = useState(0);
  return <Button onClick={() => setClicks(clicks + 1)}>Clicks: {clicks}</Button>;
}
`;
const transforms = ['typescript', 'jsx', 'imports'];
const modules = { react: React, 'react/jsx-runtime': jsxRuntime, '@maple-design/ui-react': ui };
const compile = source => source;
let root;
class PreviewBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    return this.state.error
      ? React.createElement('pre', { role: 'alert' }, String(this.state.error))
      : this.props.children;
  }
}
function render(Component) {
  root?.unmount();
  root = createRoot(preview);
  root.render(React.createElement(PreviewBoundary, null, React.createElement(Component)));
}

import { transform } from 'sucrase';
import { installTouchEmulator } from '@maple-design/touch-emulator-react';
import './style.css';

const editor = document.querySelector('#source');
const preview = document.querySelector('#preview');
const status = document.querySelector('#status');
const params = new URLSearchParams(location.hash.slice(1));
const shared = params.get('source');
editor.value = shared ?? starter;
installTouchEmulator();
document.querySelector('#run').onclick = run;
document.querySelector('#share').onclick = async () => {
  const url = new URL(location.href);
  url.hash = new URLSearchParams({ source: editor.value }).toString();
  try {
    await navigator.clipboard.writeText(url.href);
    status.textContent = 'Share link copied.';
  } catch {
    status.textContent = url.href;
  }
};
document.querySelector('#download').onclick = () => {
  const url = URL.createObjectURL(new Blob([editor.value], { type: 'text/plain' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

function run() {
  try {
    const code = transform(compile(editor.value), { transforms, jsxRuntime: 'automatic', production: true }).code;
    const exports = {};
    const load = (name) => {
      if (!Object.hasOwn(modules, name)) throw new Error('Unsupported import: ' + name);
      return { ...modules[name], __esModule: true };
    };
    new Function('require', 'exports', code)(load, exports);
    if (!exports.default) throw new Error('Export a component as default.');
    status.textContent = '';
    render(exports.default);
  } catch (error) {
    status.textContent = String(error);
  }
}

if (shared === null) run();
else status.textContent = 'Review the shared source before running it.';
