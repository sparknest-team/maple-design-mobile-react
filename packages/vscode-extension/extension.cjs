const vscode = require('vscode');
const catalog = require('./catalog.json');
const namespace = 'maple-react';
const languages = ["typescriptreact", "javascriptreact"];

function activate({ subscriptions }) {
  const register = (name, callback) => subscriptions.push(vscode.commands.registerCommand(namespace + '.' + name, callback));
  async function open(setting, source) {
    const configured = vscode.workspace.getConfiguration(namespace).get(setting);
    try {
      const url = new URL(configured);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('Expected an HTTP URL');
      const hash = source?.trim() ? new URLSearchParams({ source }).toString() : '';
      if (hash) url.hash = hash;
      let uri = vscode.Uri.parse(url.href);
      if (hash && typeof uri?.with === 'function') uri = uri.with({ fragment: hash });
      await vscode.env.openExternal(uri);
    } catch (error) {
      vscode.window.showErrorMessage('Check the ' + namespace + '.' + setting + ' setting: ' + error.message);
    }
  }
  register('openDocumentation', () => open('documentationUrl'));
  register('openPlayground', () => open('playgroundUrl'));
  register('openSelection', () => {
    const editor = vscode.window.activeTextEditor;
    return open('playgroundUrl', editor?.document.getText(editor.selection));
  });
  subscriptions.push(vscode.languages.registerCompletionItemProvider(languages, {
    provideCompletionItems(document, position) {
      if (!/<[\w-]*$/.test(document.lineAt(position).text.slice(0, position.character))) return;
      return catalog.map(({ name, path, symbol }) => {
        const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Class);
        item.detail = symbol + ' · ' + path;
        return item;
      });
    },
  }, '<'));
  subscriptions.push(vscode.languages.registerHoverProvider(languages, {
    provideHover(document, position) {
      const range = document.getWordRangeAtPosition(position, /[\w-]+/);
      const entry = range && catalog.find(({ name }) => name === document.getText(range));
      if (entry) return new vscode.Hover(new vscode.MarkdownString().appendCodeblock(entry.symbol + ' · ' + entry.path), range);
    },
  }));
}
module.exports = { activate };
