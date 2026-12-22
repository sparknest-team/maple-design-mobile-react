export default function LazyTabDrafts() {
  return (
    <section aria-label="Lazy panels and drafts">
      <p>Use the arrow keys to move focus and Enter to activate. Enter text in both panels, return to Overview, and reopen the drafts.</p>
      <MpTabs tabListAriaLabel="Lazy panels and drafts" lazyLoad activationMode="manual">
        <MpTabPane name="overview" title="Overview">Choose a draft panel.</MpTabPane>
        <MpTabPane name="draft" title="Saved draft">
          <label>Dispatch note <MpInput editMode="direct" defaultValue="" /></label>
        </MpTabPane>
        <MpTabPane name="estimate" title="Temporary estimate" destroyOnHide>
          <label>Estimate note <MpInput editMode="direct" defaultValue="" /></label>
        </MpTabPane>
      </MpTabs>
    </section>
  );
}
