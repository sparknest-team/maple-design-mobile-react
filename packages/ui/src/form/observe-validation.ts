// Automatic event handlers have no caller to await their validation Promise.
// Imperative validation keeps returning its rejection to the caller unchanged.
export function observeValidation(result: Promise<unknown> | undefined, owner: Document | undefined) {
  void result?.catch(error => {
    const view = owner?.defaultView;
    if (typeof view?.reportError === "function") view.reportError(error);
    else console.error(error);
  });
}
