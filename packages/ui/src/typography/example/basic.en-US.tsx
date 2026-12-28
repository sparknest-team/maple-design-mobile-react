import "@maple-design/ui-react/style";
import "@maple-design/ui-react/utilities/style";

export default function TypographyExample() {
  return (
    <div className="demo mp-px-16 mp-py-16" style={{ padding: 16 }}>
      <div className="mp-content-primary mp-mb-8" style={{ marginBottom: 8 }}>mp-content-primary Primary text</div>
      <div className="mp-content-secondary mp-mb-8" style={{ marginBottom: 8 }}>mp-content-secondary Secondary</div>
      <div className="mp-content-tertiary mp-mb-8" style={{ marginBottom: 8 }}>mp-content-tertiary Supporting</div>
      <div className="mp-content-decorative">mp-content-decorative Subtle</div>
      <div className="mp-content-tertiary mp-mt-24" style={{ marginTop: 24 }}>
        For PC typography utilities see Cedar Typography; Mobile uses tokens / Atomic CSS.
      </div>
    </div>
  );
}
